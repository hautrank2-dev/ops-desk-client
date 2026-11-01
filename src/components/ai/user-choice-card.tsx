"use client";

import { UserRound } from "lucide-react";
import { StatusPill } from "@/components/ui/status-pill";
import { USER_ROLE_TONE } from "@/constants/tones";
import { AiCardModel } from "@/types/ai";

type Props = {
  data: Extract<AiCardModel, { type: "user_choice" }>["data"];
  disabled?: boolean;
  onSelect: (text: string) => void;
};

// Several users share the requested name: one button per candidate. Clicking
// sends a normal chat message carrying the user id so the assistant re-calls assign_ticket.
export const UserChoiceCard = ({ data, disabled, onSelect }: Props) => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border/60 bg-card">
      <p className="border-b border-border/60 px-3 py-2 text-xs font-semibold">
        Choose who to assign {data.ticket} to
      </p>
      <ul className="flex flex-col">
        {data.candidates.map((user) => (
          <li key={user.id} className="border-b border-border/40 last:border-b-0">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelect(`Assign ${data.ticket} to user ${user.id} (${user.name}${user.email ? `, ${user.email}` : ""})`)}
              className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left hover:bg-muted disabled:pointer-events-none disabled:opacity-50"
            >
              <UserRound className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {[user.username && `@${user.username}`, user.email].filter(Boolean).join(" · ")}
                </span>
              </span>
              {user.role && (
                <StatusPill tone={USER_ROLE_TONE[user.role] ?? "gray"} className="capitalize">
                  {user.role}
                </StatusPill>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
