
import { Avatar } from "../Avatar";
import type { ProfileProps } from "./Profile.types";

export function Profile(props: ProfileProps) {
  return <Avatar {...props} />;
}