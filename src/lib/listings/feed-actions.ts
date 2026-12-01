"use server";

import { getFeedPage } from "./feed";
import { parseFeedFilters } from "./filters";
import { getSession } from "@/lib/session";

// Next page of the home feed, called by FeedList (auto-load + "Load more").
// Takes the query string and re-parses it, so nothing from the client is trusted as-is.
export async function loadFeedPage(query: string, cursor: string) {
  const params = new URLSearchParams(query);
  // Group repeated keys (?condition=new&condition=good) into arrays, like Next's searchParams.
  const record: Record<string, string[]> = {};
  for (const [key, value] of params) (record[key] ??= []).push(value);
  const session = await getSession();
  return getFeedPage(parseFeedFilters(record), cursor, new Date(), session?.user.id);
}
