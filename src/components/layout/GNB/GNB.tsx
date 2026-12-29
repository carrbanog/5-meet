import Link from "next/link";
import Image from "next/image";
import { DesktopMenu } from "./DesktopMenu";
import { Suspense } from "react";
import GNBAuthSection from "./GNBAuthSection";

export default function GNB() {
  return (
    <header className="relative w-full bg-[#f5f7f8]">
      <div className="mx-auto flex h-16 w-full items-center px-4 md:w-[90%] md:max-w-280 md:px-6 lg:max-w-350">
        {/* 로고 */}
        <Link
          href="/meetings"
          className="shrink-0 text-xl font-bold text-emerald-500 md:text-2xl"
        >
          <Image src={"/logo.svg"} alt="같이달램" width={112} height={39} />
        </Link>

        {/* 데스크탑 / 태블릿 메뉴 */}
        <DesktopMenu />

        <div className="ml-auto flex items-center gap-3">
          <Suspense
            fallback={null}
          >
            <GNBAuthSection />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
