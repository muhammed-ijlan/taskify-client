/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../api/axios"; // 👈 import your axios instance

const Register = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const formik = useFormik({
    initialValues: { fullname: "", email: "", password: "" },
    validationSchema: Yup.object({
      fullname: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setErrorMessage("");
        const res = await api.post("/auth/register", values);
        if (res.data.isError) {
          setErrorMessage(res.data.message);
        } else {
          navigate("/login");
        }
      } catch (err: any) {
        setErrorMessage(
          err.response?.data?.message || "Something went wrong. Try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      minHeight="80vh"
    >
      <Box
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom mb={3}>
          Register
        </Typography>

        <Stack spacing={2}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <TextField
            label="Full Name"
            fullWidth
            {...formik.getFieldProps("fullname")}
            error={formik.touched.fullname && Boolean(formik.errors.fullname)}
            helperText={formik.touched.fullname && formik.errors.fullname}
          />
          <TextField
            label="Email"
            type="email"
            fullWidth
            {...formik.getFieldProps("email")}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            {...formik.getFieldProps("password")}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Registering..." : "Register"}
          </Button>

          <Typography
            textAlign="center"
            variant="body2"
            sx={{ mt: 1, cursor: "pointer" }}
            color="primary"
            onClick={() => navigate("/login")}
          >
            Already have an account? Login
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default Register;
