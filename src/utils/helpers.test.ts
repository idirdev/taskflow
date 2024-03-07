import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  generateId,
  formatDate,
  getPriorityColor,
  getPriorityDot,
  getInitials,
  getAvatarColor,
  truncateText,
  formatDateTime,
} from "./helpers";

describe("generateId", () => {
  it("generates a string id", () => {
    const id = generateId("task");
    expect(typeof id).toBe("string");
    expect(id.startsWith("task-")).toBe(true);
  });
  it("generates unique ids", () => {
    const ids = new Set(Array.from({ length: 50 }, () => generateId("x")));
    expect(ids.size).toBe(50);
  });
  it("uses default prefix 'task'", () => {
    const id = generateId();
    expect(id.startsWith("task-")).toBe(true);
  });
  it("uses custom prefix", () => {
    const id = generateId("col");
    expect(id.startsWith("col-")).toBe(true);
  });
});

describe("formatDate", () => {
  it("returns 'No due date' for null", () => {
    expect(formatDate(null)).toBe("No due date");
  });
  it("returns 'Today' for today's date", () => {
    const today = new Date().toISOString();
    expect(formatDate(today)).toBe("Today");
  });
  it("returns 'Tomorrow' for tomorrow's date", () => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString();
    expect(formatDate(tomorrow)).toBe("Tomorrow");
  });
  it("returns overdue string for past dates", () => {
    const past = new Date(Date.now() - 3 * 86400000).toISOString();
    const result = formatDate(past);
    expect(result).toContain("overdue");
  });
  it("returns 'In X days' for near-future dates", () => {
    const future = new Date(Date.now() + 3 * 86400000).toISOString();
    const result = formatDate(future);
    expect(result).toContain("In");
  });
});

describe("getPriorityColor", () => {
  it("returns green class for low priority", () => {
    expect(getPriorityColor("low")).toContain("green");
  });
  it("returns amber class for medium priority", () => {
    expect(getPriorityColor("medium")).toContain("amber");
  });
  it("returns red class for high priority", () => {
    expect(getPriorityColor("high")).toContain("red");
  });
  it("returns red class for critical priority", () => {
    expect(getPriorityColor("critical")).toContain("red");
  });
});

describe("getPriorityDot", () => {
  it("returns green dot for low", () => {
    expect(getPriorityDot("low")).toContain("green");
  });
  it("returns amber dot for medium", () => {
    expect(getPriorityDot("medium")).toContain("amber");
  });
  it("returns red dot for high/critical", () => {
    expect(getPriorityDot("high")).toContain("red");
    expect(getPriorityDot("critical")).toContain("red");
  });
});

describe("getInitials", () => {
  it("returns initials from full name", () => {
    expect(getInitials("John Doe")).toBe("JD");
  });
  it("handles single name", () => {
    expect(getInitials("Alice")).toBe("A");
  });
  it("limits to 2 characters", () => {
    expect(getInitials("John Michael Doe").length).toBeLessThanOrEqual(2);
  });
  it("returns uppercase initials", () => {
    const initials = getInitials("alice bob");
    expect(initials).toBe(initials.toUpperCase());
  });
});

describe("getAvatarColor", () => {
  it("returns a Tailwind bg-* class", () => {
    const color = getAvatarColor("Alice");
    expect(color).toMatch(/^bg-\w+-\d+$/);
  });
  it("same name always returns same color", () => {
    expect(getAvatarColor("Bob")).toBe(getAvatarColor("Bob"));
  });
  it("different names return from valid set", () => {
    const validColors = ["bg-blue-500","bg-purple-500","bg-pink-500","bg-indigo-500","bg-cyan-500","bg-teal-500","bg-emerald-500","bg-orange-500"];
    expect(validColors).toContain(getAvatarColor("Charlie"));
  });
});

describe("truncateText", () => {
  it("returns short text unchanged", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });
  it("truncates long text with ellipsis", () => {
    const result = truncateText("hello world this is a long text", 10);
    expect(result.endsWith("...")).toBe(true);
    expect(result.length).toBeLessThanOrEqual(13);
  });
  it("returns text exactly at max length unchanged", () => {
    expect(truncateText("abcde", 5)).toBe("abcde");
  });
});

describe("formatDateTime", () => {
  it("returns a string for valid date", () => {
    const result = formatDateTime("2026-01-15T10:30:00Z");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
  it("includes month abbreviation", () => {
    const result = formatDateTime("2026-01-15T10:30:00Z");
    expect(result).toMatch(/Jan/i);
  });
});
