"use client"

import { AccountsNavbar } from "@/components/accounts-navbar";

type AccountLikeScaffoldProps = {
  header?: React.ReactNode;
  leftColumn: React.ReactNode;
  rightColumn?: React.ReactNode;
};

export function AccountLikeScaffold({ header, leftColumn, rightColumn }: AccountLikeScaffoldProps) {
  return (
    <div className="w-full">
      <AccountsNavbar />
      <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
        {header}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">{leftColumn}</div>
          <div className="space-y-6">{rightColumn}</div>
        </div>
      </div>
    </div>
  );
}


