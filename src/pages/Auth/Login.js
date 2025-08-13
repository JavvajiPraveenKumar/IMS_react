
import React from "react";
import { Paper, Typography, Box } from "@mui/material";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { TextField, Button } from "@mui/material";

import "./Login.css"; 

const Login = () => {
 
  const submit=(values)=>{
  
  }



  return (
    <div className="login-container">
      <Paper className="login-box" elevation={3}>
        {/* Left Side - Logo */}
        <div className="login-left">
          <Typography variant="h5" className="company-name">
            Reddy Garage
          </Typography>
          <Typography variant="body2" className="company-tagline">
            Your Trusted Partner
          </Typography>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-right">
          <Typography variant="h6" className="login-heading">
            Login
          </Typography>

          {/* 🔜 Formik form goes here */}
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={Yup.object({
              email: Yup.string().email("Invalid email").required("Required"),
              password: Yup.string().min(6, "Minimum 6 characters").required("Required"),
            })}
            onSubmit={(values) => {
                submit(values); 
            }}
          >
            {({ errors, touched }) => (
              <Form className="login-form">
                <Field
                  as={TextField}
                  name="email"
                  label="Email"
                  fullWidth
                  margin="normal"
                  error={touched.email && !!errors.email}
                  helperText={<ErrorMessage name="email" />}
                />

                <Field
                  as={TextField}
                  name="password"
                  label="Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  error={touched.password && !!errors.password}
                  helperText={<ErrorMessage name="password" />}
                />

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  className="login-button"
                >
                  Login
                </Button>
              </Form>
            )}
          </Formik>
          <Typography variant="body2" className="company-tagline">
            Don't have an Account sign-up
          </Typography>


        </div>
      </Paper>
    </div>
  );
};

export default Login;
