import * as yup from "yup";

const defaultValues = {
  firstName: "",
  lastName: "",
  phone: "",
  avatar: "",
  walletAddress: "",
  instagram: "",
  twitter: "",
  facebook: "",
  walletType: "",
};

const schema = yup.object({
  avatar: yup.string().optional(),
  firstName: yup.string().required("Field is required"),
  lastName: yup.string().required("Field is required"),
  phone: yup.string().required("Field is required"),
  walletAddress: yup.string().required("Field is required"),
  instagram: yup.string().required("Field is required"),
  facebook: yup.string().required("Field is required"),
  twitter: yup.string().required("Field is required"),
  walletType: yup.string().required("Field is required"),
});

export const accountSettingSchema = { defaultValues, schema };
