import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import "./App.css";

const API_URL = "http://localhost:3001/profile";

function App() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      bio: "",
      notifications: false,
    },
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch profile");
      }
      return response.json();
    },
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: async (formData) => {
      if (formData.email === "conflict@example.com") {
        throw {
          field: "email",
          message: "This email is already taken by another user.",
        };
      }

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      return response.json();
    },
    onSuccess: (updatedData) => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      reset(updatedData);
      alert("Profile saved successfully!");
    },
    onError: (error) => {
      if (error.field === "email") {
        setError("email", {
          type: "server",
          message: error.message,
        });
      }
    },
  });

  const onSubmit = (formData) => {
    mutation.mutate(formData);
  };

  if (isLoading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (isError) {
    return <div className="loading">Error loading profile.</div>;
  }

  return (
    <main className="container">
      <h1>Edit User Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Username</label>
        <input
          type="text"
          {...register("username", {
            required: "Username is required",
          })}
        />
        {errors.username && <p className="error">{errors.username.message}</p>}

        <label>Email</label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Bio</label>
        <textarea
          rows="5"
          {...register("bio")}
        ></textarea>

        <div className="checkbox-row">
          <input type="checkbox" {...register("notifications")} />
          <label>Receive notifications</label>
        </div>

        <button type="submit" disabled={!isDirty || mutation.isPending}>
          {mutation.isPending ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </main>
  );
}

export default App;