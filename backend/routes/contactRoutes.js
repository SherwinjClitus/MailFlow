const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");

// GET all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
      error: error.message,
    });
  }
});

// POST create a new contact
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, tags, consentGiven } = req.body;

    // Validate required fields
    if (!firstName || !email) {
      return res.status(400).json({
        success: false,
        message: "First name and email are required",
      });
    }

    // Check whether email already exists
    const existingContact = await Contact.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingContact) {
      return res.status(409).json({
        success: false,
        message: "A contact with this email already exists",
      });
    }

    // Create contact
    const contact = await Contact.create({
      firstName,
      lastName,
      email,
      tags,
      consentGiven: consentGiven === true,
    });

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create contact",
      error: error.message,
    });
  }
});

module.exports = router;
