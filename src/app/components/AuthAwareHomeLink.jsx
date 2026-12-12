"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "../utils/auth";

export default function AuthAwareHomeLink({ children, className }) {
  const router = useRouter();

  const handleClick = (event) => {
    event.preventDefault();
    router.push(isLoggedIn() ? "/home" : "/");
  };

  return (
    <Link href="/" className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
