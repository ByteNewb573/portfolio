/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import { db, userProfile } from '../database';
import { sendContactEmail } from '../config/nodemailer';

/**
 * Controller for retrieving skills
 */
export async function getSkills(req: Request, res: Response) {
  try {
    const skills = await db.getSkills();
    res.status(200).json({
      success: true,
      count: skills.length,
      data: skills
    });
  } catch (error: any) {
    console.error('Error fetching skills in controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve skills catalog.',
      error: error.message
    });
  }
}

/**
 * Controller for retrieving projects
 */
export async function getProjects(req: Request, res: Response) {
  try {
    const projects = await db.getProjects();
    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error: any) {
    console.error('Error fetching projects in controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve projects catalog.',
      error: error.message
    });
  }
}

/**
 * Controller for retrieving the user developer profile summary
 */
export async function getProfile(req: Request, res: Response) {
  try {
    res.status(200).json({
      success: true,
      data: userProfile
    });
  } catch (error: any) {
    console.error('Error fetching profile in controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user profile.',
      error: error.message
    });
  }
}

/**
 * Controller for saving and emailing contact messages with robust validation
 */
export async function submitContact(req: Request, res: Response) {
  try {
    const { name, email, subject, message } = req.body;

    // Backend Validation
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required and cannot be empty.' });
    }
    if (name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters long.' });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Email address is required.' });
    }
    
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    if (!subject || typeof subject !== 'string' || !subject.trim()) {
      return res.status(400).json({ success: false, message: 'Subject is required.' });
    }
    if (subject.trim().length < 3) {
      return res.status(400).json({ success: false, message: 'Subject must be at least 3 characters long.' });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message content is required.' });
    }
    if (message.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters long.' });
    }

    // 1. Save to Database (Mongoose or JSON store)
    const savedMessage = await db.addContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim()
    });

    // 2. Dispatch Email through Nodemailer
    const emailResult = await sendContactEmail({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been successfully logged and sent!',
      data: savedMessage,
      emailSent: emailResult.success,
      emailPreview: emailResult.previewUrl || null
    });
  } catch (error: any) {
    console.error('Error during contact form submission:', error);
    res.status(500).json({
      success: false,
      message: 'An unexpected internal error occurred while processing your message.',
      error: error.message
    });
  }
}

/**
 * Controller to get database and environment connection status
 */
export async function getDatabaseStatus(req: Request, res: Response) {
  try {
    const isConnected = db.isUsingMongo();
    const uri = db.getMongoUri();
    res.status(200).json({
      success: true,
      connected: isConnected,
      uri: uri,
      databaseType: isConnected ? 'MongoDB (Atlas / Custom)' : 'Local File Storage (Fallback)'
    });
  } catch (error: any) {
    console.error('Error fetching database status:', error);
    res.status(500).json({
      success: false,
      connected: false,
      message: 'Failed to retrieve connection metrics.',
      error: error.message
    });
  }
}

