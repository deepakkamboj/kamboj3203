import { redirect } from "next/navigation";

export default function ApplyPage() {
  redirect("/tour?intent=apply");
}
