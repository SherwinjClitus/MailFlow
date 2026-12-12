import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    consentGiven: false,
  });

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      setError("");

      const response = await axios.get("http://localhost:5000/api/contacts");

      setContacts(response.data.contacts);
    } catch (err) {
      console.error("Contacts API error:", err);
      setError("Unable to fetch contacts. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      consentGiven: false,
    });
    setFormError("");
  };

  // Close dialog
  const handleClose = () => {
    if (saving) return;

    setOpen(false);
    resetForm();
  };

  // Save contact
  const handleSubmit = async () => {
    if (!formData.firstName.trim() || !formData.email.trim()) {
      setFormError("First name and email are required.");
      return;
    }

    try {
      setSaving(true);
      setFormError("");

      await axios.post("http://localhost:5000/api/contacts", {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        consentGiven: formData.consentGiven,
      });

      await fetchContacts();

      setOpen(false);
      resetForm();
    } catch (err) {
      console.error("Create contact error:", err);

      if (err.response?.status === 409) {
        setFormError("A contact with this email already exists.");
      } else if (err.response?.status === 400) {
        setFormError(err.response.data.message || "Please check your input.");
      } else {
        setFormError("Unable to create contact. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={1}>
        Contacts
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Manage and organize your email subscribers.
      </Typography>

      {/* Add Contact Button */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Button
          variant="contained"
          onClick={() => {
            setFormError("");
            setOpen(true);
          }}
        >
          Add Contact
        </Button>
      </Box>

      {/* Add Contact Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Contact</DialogTitle>

        <DialogContent>
          {formError && (
            <Alert severity="error" sx={{ mt: 1 }}>
              {formError}
            </Alert>
          )}

          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
          />
          <FormControlLabel
            control={
              <Checkbox
                name="consentGiven"
                checked={formData.consentGiven}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    consentGiven: e.target.checked,
                  })
                }
              />
            }
            label="Contact has given permission to receive marketing emails"
          />
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={saving}>
            Cancel
          </Button>

          <Button variant="contained" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving..." : "Save Contact"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Loading */}
      {loading && <CircularProgress />}

      {/* Fetch Error */}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Contacts Table */}
      {!loading && !error && (
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Email</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Status</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Consent</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {contacts.length > 0 ? (
                  contacts.map((contact) => (
                    <TableRow key={contact._id}>
                      <TableCell>
                        {contact.firstName} {contact.lastName}
                      </TableCell>

                      <TableCell>{contact.email}</TableCell>

                      <TableCell>
                        <Chip
                          label={contact.status}
                          color={
                            contact.status === "subscribed"
                              ? "success"
                              : contact.status === "unsubscribed"
                                ? "warning"
                                : "error"
                          }
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        {contact.consentGiven ? "Yes" : "No"}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No contacts found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
}

export default Contacts;
