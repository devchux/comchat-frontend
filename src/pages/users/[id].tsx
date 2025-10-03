import ProfileImage from "@/components/features/profile-image";
import DashboardLayout from "@/components/layouts/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFetch } from "@/hooks/use-fetch";
import { useGetParams } from "@/hooks/use-get-params";
import { capitalize, getBadgeStatus, toBase64 } from "@/lib/utils";
import { accountSettingSchema } from "@/schemas/settings/account";
import { User } from "@/types/common";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { ChangeEventHandler, useState } from "react";
import { Path, useForm } from "react-hook-form";

const UserDetail = () => {
  const { id } = useGetParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState("account");
  const { defaultValues, schema } = accountSettingSchema;

  const accountForm = useForm({ defaultValues, resolver: yupResolver(schema) });

  const {
    firstName,
    lastName,
    phone,
    avatar,
    walletAddress,
    instagram,
    facebook,
    twitter,
    walletType,
  } = accountForm.getValues();

  useFetch<{ data: User }>(`/users/${id}`, {
    onSuccess(data) {
      setUser(data?.data);
    },
  });

  const onAccountChange: ChangeEventHandler<HTMLInputElement> = ({
    target: { name, value },
  }) => {
    accountForm.setValue(name as Path<typeof defaultValues>, value);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 p-3 max-w-screen-sm mx-auto">
        <div className="flex flex-col items-center space-y-2">
          <ProfileImage
            editMode
            src={avatar ?? ""}
            className="w-20 h-20"
            onChange={async (e) => {
              const files = e.target.files;
              if (files && files.length) {
                const file = await toBase64(files[0]);

                accountForm.setValue("avatar", file);
              }
            }}
          />
          <h5>
            {capitalize(user?.firstName ?? "")}{" "}
            {capitalize(user?.lastName ?? "")}
          </h5>
          <div>
            {capitalize(user?.type ?? "")}{" "}
            <Badge variant={getBadgeStatus(user?.status ?? "")}>
              {capitalize(user?.status ?? "")}
            </Badge>
          </div>
          <div></div>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 gap-1">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="identity">Identity</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  name="firstName"
                  value={firstName}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  name="lastName"
                  value={lastName}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  name="phone"
                  value={phone}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="walletType">Wallet Type</Label>
                <Select
                  value={walletType}
                  onValueChange={(value) =>
                    accountForm.setValue("walletType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select wallet type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BTC">BTC</SelectItem>
                    <SelectItem value="USDT">USDT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="walletAddress">Wallet Address</Label>
                <Input
                  name="walletAddress"
                  value={walletAddress}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  name="instagram"
                  value={instagram}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter</Label>
                <Input
                  name="twitter"
                  value={twitter}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook</Label>
                <Input
                  name="facebook"
                  value={facebook}
                  onChange={onAccountChange}
                  className="w-full"
                />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="security">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <Input
                  id="name"
                  // value={name}
                  // onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Confirm New Password</Label>
                <Input
                  id="name"
                  // value={name}
                  // onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="identity">
            {/* Notifications settings content here */}
          </TabsContent>
        </Tabs>
        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserDetail;
