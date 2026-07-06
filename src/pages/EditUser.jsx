import React from 'react'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { User, Mail } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { updateUser } from "../redux/UserReducer";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"

import { Button } from "@/components/ui/button";


const EditUser = () => {
  const { id } = useParams();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) =>
    state.users.find((user) => user.id === id)
  );

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-xl font-semibold">User not found!</h1>
      </div>
    );
  }

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setNameError("");
    setEmailError("");

    if (!name.trim()) {
      setNameError("Name is required.");
      return;
    }

    if (!email.trim()) {
      setEmailError("Email is required.");
      return;
    }
    if (name.trim().length < 5) {
      setNameError("Name must contain at least 5 characters.");
      return;
    }

    if (name.trim().length > 15) {
      setNameError("Maximum 15 characters allowed.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setEmailError("Please enter a valid email.");
      return;
    }

    dispatch(
      updateUser({
        id,
        name: name.trim(),
        email: email.trim(),
      })
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md rounded-2xl border border-slate-200 shadow-2xl backdrop-blur-sm">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold text-slate-800">
            Edit User
          </CardTitle>

          <CardDescription className="text-slate-500">
            Update the user's information.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup className="space-y-6">

              <Field>
                <FieldLabel>Name</FieldLabel>

                <InputGroup className="shadow-sms">
                  <InputGroupInput
                  className="focus-visible:ring-2 focus-visible:ring-indigo-400"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setNameError("");
                    }}
                  />

                  <InputGroupAddon>
                    <User size={18} />
                  </InputGroupAddon>
                </InputGroup>

                <FieldDescription className={nameError ? "text-red-500 font-medium" : ""}>
                  {nameError || "Name must be 5–15 characters."}
                </FieldDescription>


              </Field>

              <Field>
                <FieldLabel>Email</FieldLabel>

                <InputGroup className="shadow-sms">
                  <InputGroupInput
                  className="focus-visible:ring-2 focus-visible:ring-indigo-400"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setEmailError("");
                    }}
                  />

                  <InputGroupAddon>
                    <Mail size={18} />
                  </InputGroupAddon>
                </InputGroup>

                <FieldDescription className={emailError ? "text-red-500 font-medium" : ""}>
                  {emailError || "Enter a valid email address."}
                </FieldDescription>
              </Field>

              <div className="flex justify-end gap-3 pt-4">
                <Button className="rounded-lg" type="button" variant="outline" onClick={() => navigate("/")}>Cancel</Button>
                <Button className="rounded-lg shadow-md" type="submit" disabled={!name.trim() || !email.trim()}>Save Changes</Button>

              </div>

            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditUser