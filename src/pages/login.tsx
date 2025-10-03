import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSend } from "@/hooks/use-send";
import { loginSchema } from "@/schemas/login";
import { useStore } from "@/stores";
import { User } from "@/types/common";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { useForm } from "react-hook-form";

const Login = () => {
  const { setAuth } = useStore();
  const router = useRouter();
  const { defaultValues, schema } = loginSchema;

  const form = useForm({ defaultValues, resolver: yupResolver(schema) });

  const { mutate, isPending } = useSend<
    {
      email: string;
      password: string;
      period: Date;
    },
    { token: string; user: User }
  >("/auth/login", {
    onSuccess(data) {
      setAuth({ details: data.user, token: data.token });
      router.push("/chat");
    },
  });

  const onSubmit = (values: typeof defaultValues) => {
    mutate({ ...values, period: new Date() });
  };

  return (
    <main className="h-dvh flex flex-col justify-center items-center">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-96 border p-6 rounded-md flex flex-col gap-5"
      >
        <div>
          <Label>Email</Label>
          <Input type="email" name="email" formHandler={form} />
        </div>
        <div>
          <Label>Password</Label>
          <Input type="password" formHandler={form} name="password" />
        </div>
        <Button type="submit" disabled={isPending}>
          Login
        </Button>
        <Link href="/forgot-password">Forgot password?</Link>
      </form>
    </main>
  );
};

export default Login;
