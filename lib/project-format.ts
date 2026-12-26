import type { Project } from "./project-schema";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const projectTypeLabels: Record<Project["type"], string> = {
  employer: "Employer",
  client: "Client",
  team: "Team",
  personal: "Personal",
};

function formatMonth(value: string): string {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

export function formatPeriod({ start, end }: Project["period"]): string {
  if (!end) return `${formatMonth(start)} to present`;
  return start === end ? formatMonth(start) : `${formatMonth(start)} to ${formatMonth(end)}`;
}

export function formatDate(value: string): string {
  const [year, month, day] = value.split("-");
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}
