import { City } from '../models/index.js';

export const listCities = async (req, res) => {
  const cities = await City.findAll();
  res.json(cities);
};

export const createCity = async (req, res) => {
  const { name, country, countryId } = req.body;
  const city = await City.create({ name, country, countryId });
  res.status(201).json(city);
};

export const deleteCity = async (req, res) => {
  const { id } = req.params;
  const city = await City.findByPk(id);
  if (!city) return res.status(404).json({ message: 'City not found' });
  await city.destroy();
  res.status(204).send();
};

export const updateCity = async (req, res) => {
  const { id } = req.params;
  const city = await City.findByPk(id);
  if (!city) return res.status(404).json({ message: 'City not found' });
  const { name, country, countryId } = req.body;
  city.name = name ?? city.name;
  city.country = country ?? city.country;
  city.countryId = countryId ?? city.countryId;
  await city.save();
  res.json(city);
};
