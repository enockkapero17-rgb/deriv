import type { User } from "@supabase/supabase-js";

export type UserIdentity = {
  name: string;
  email: string;
  initials: string;
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

export const getUserIdentity = (user: User): UserIdentity => {
  const email = user.email ?? "";
  const metadataName = user.user_metadata.full_name ?? user.user_metadata.name;
  const name =
    typeof metadataName === "string" && metadataName.trim()
      ? metadataName.trim()
      : email.split("@")[0] || "Account";

  return {
    name,
    email,
    initials: getInitials(name),
  };
};
