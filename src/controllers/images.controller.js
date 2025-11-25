import { Image, Hotel } from '../models/index.js';
import cloudinary from '../config/cloudinary.js';
import { normalizePublicIdFromUrl } from '../utils/normalizePublicIdFromUrl.js';

export const listImages = async (req, res) => {
  const images = await Image.findAll({ include: { model: Hotel, attributes: ['id', 'name'] } });
  res.json(images);
};

export const createImage = async (req, res) => {
  const { url, hotelId } = req.body;
  const image = await Image.create({ url, hotelId });
  res.status(201).json(image);
};

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    const { hotelId } = req.body;
    if (!hotelId) {
      return res.status(400).json({ message: 'hotelId is required' });
    }

    // Upload to Cloudinary from buffer
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'hotel_images', resource_type: 'auto' },
      async (error, result) => {
        if (error) {
          return res.status(500).json({ message: 'Error uploading to Cloudinary', error: error.message });
        }

        try {
          const publicId = normalizePublicIdFromUrl(result.secure_url);
          const image = await Image.create({
            url: result.secure_url,
            publicId,
            hotelId: parseInt(hotelId)
          });

          res.status(201).json({
            id: image.id,
            url: image.url,
            publicId: image.publicId,
            hotelId: image.hotelId
          });
        } catch (dbError) {
          res.status(500).json({ message: 'Error saving image to database', error: dbError.message });
        }
      }
    );

    stream.end(req.file.buffer);
  } catch (err) {
    res.status(500).json({ message: 'Error processing upload', error: err.message });
  }
};

export const deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    const image = await Image.findByPk(id);
    if (!image) return res.status(404).json({ message: 'Image not found' });

    // Delete from Cloudinary first
    if (image.publicId) {
      try {
        await cloudinary.uploader.destroy(image.publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting from Cloudinary:', cloudinaryError);
        // Continuar sin error si falla en Cloudinary
      }
    }

    // Delete from database
    await image.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Error deleting image', error: err.message });
  }
};

