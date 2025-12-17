"use client";
import { ReactNode } from "react";
import { Header } from "../Header";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface FormProps {
  children: ReactNode | ReactNode[];
}

export const Form = ({ children }: FormProps) => {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-7">
      <div className="flex">
        <Image
          onClick={() => router.push("/")}
          className="w-6 h-6"
          src="/ArrowLeft.svg"
          alt="back button"
          width={6}
          height={6}
        />
        <Header title="Recipient details" />
      </div>
      <div className="space-y-2 flex flex-col gap-20">{children}</div>;
    </div>
  );
};
