import * as yup from "yup";

const defaultValues = {
  email: "",
  password: "",
};

const schema = yup.object({
  email: yup
    .string()
    .email("Provide a valid email")
    .required("Field is required"),
  password: yup.string().required("Field is required"),
});

export const loginSchema = { defaultValues, schema };
