import ProfileImage from "@/components/features/profile-image";
import Table from "@/components/features/table";
import DashboardLayout from "@/components/layouts/dashboard";
import { Badge } from "@/components/ui/badge";
import { useFetch } from "@/hooks/use-fetch";
import { capitalize, getBadgeStatus } from "@/lib/utils";
import { User } from "@/types/common";
import Link from "next/link";
import React from "react";
import { FaEye } from "react-icons/fa6";

const Users = () => {
  const { data } = useFetch<{ data: User[] }>("/users");

  return (
    <DashboardLayout>
      <div className="p-4 border-b">
        <h4 className="text-2xl font-semibold">Users</h4>
      </div>
      <div className="py-5 px-3">
        <Table
          headings={[
            "",
            "Email",
            "Full Name",
            "Phone Number",
            "Status",
            "Type",
            "",
          ]}
          data={data?.data ?? []}
          fieldGenerator={({
            _id,
            email,
            firstName,
            lastName,
            phone,
            status,
            type,
            avatar,
          }) => ({
            avatar: (
              <ProfileImage
                src={avatar ?? ""}
                firstName={firstName}
                lastName={lastName}
              />
            ),
            email,
            full_name: (
              <span>
                {capitalize(firstName)} {capitalize(lastName)}
              </span>
            ),
            phone_number: phone,
            type: capitalize(type),
            status: (
              <Badge variant={getBadgeStatus(status)}>
                {capitalize(status)}
              </Badge>
            ),
            action: (
              <Link href={`/users/${_id}`}>
                <FaEye />
              </Link>
            ),
          })}
        />
      </div>
    </DashboardLayout>
  );
};

export default Users;
