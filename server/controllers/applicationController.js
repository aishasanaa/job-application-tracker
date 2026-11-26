import mongoose from 'mongoose';
import Application, { APPLICATION_STATUSES } from '../models/Application.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function findOwnedApplication(id, userId) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError(400, 'Invalid application ID');
  }

  const application = await Application.findById(id);
  if (!application) {
    throw new AppError(404, 'Application not found');
  }

  if (application.user.toString() !== userId.toString()) {
    throw new AppError(403, 'Not authorized to access this application');
  }

  return application;
}

export const getApplications = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const filter = { user: req.user._id };

  if (status && status !== 'all') {
    if (!APPLICATION_STATUSES.includes(status)) {
      throw new AppError(400, `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`);
    }
    filter.status = status;
  }

  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: regex }, { position: regex }];
  }

  const applications = await Application.find(filter).sort({ createdAt: -1 });
  res.json(applications);
});

export const getApplicationStats = asyncHandler(async (req, res) => {
  const counts = await Application.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const stats = APPLICATION_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  let total = 0;
  for (const row of counts) {
    if (stats[row._id] !== undefined) {
      stats[row._id] = row.count;
      total += row.count;
    }
  }

  res.json({ ...stats, total });
});

export const getApplicationById = asyncHandler(async (req, res) => {
  const application = await findOwnedApplication(req.params.id, req.user._id);
  res.json(application);
});

export const createApplication = asyncHandler(async (req, res) => {
  const { company, position, status, location, jobLink, salary, notes, appliedDate } = req.body;

  if (!company?.trim() || !position?.trim()) {
    throw new AppError(400, 'Company and position are required');
  }

  const application = await Application.create({
    user: req.user._id,
    company: company.trim(),
    position: position.trim(),
    status: status || 'applied',
    location: location?.trim() || '',
    jobLink: jobLink?.trim() || '',
    salary: salary?.trim() || '',
    notes: notes?.trim() || '',
    appliedDate: appliedDate || Date.now(),
  });

  res.status(201).json(application);
});

export const updateApplication = asyncHandler(async (req, res) => {
  const application = await findOwnedApplication(req.params.id, req.user._id);
  const { company, position, status, location, jobLink, salary, notes, appliedDate } = req.body;

  if (company !== undefined) {
    if (!company.trim()) throw new AppError(400, 'Company cannot be empty');
    application.company = company.trim();
  }
  if (position !== undefined) {
    if (!position.trim()) throw new AppError(400, 'Position cannot be empty');
    application.position = position.trim();
  }
  if (status !== undefined) application.status = status;
  if (location !== undefined) application.location = location.trim();
  if (jobLink !== undefined) application.jobLink = jobLink.trim();
  if (salary !== undefined) application.salary = salary.trim();
  if (notes !== undefined) application.notes = notes.trim();
  if (appliedDate !== undefined) application.appliedDate = appliedDate || application.appliedDate;

  await application.save();
  res.json(application);
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await findOwnedApplication(req.params.id, req.user._id);
  await application.deleteOne();
  res.json({ message: 'Application deleted' });
});
