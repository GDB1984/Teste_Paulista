import { formatDuration, formatFollowers, cn, truncate } from "@/lib/utils";

describe("formatDuration", () => {
  it("formats milliseconds to mm:ss", () => {
    expect(formatDuration(210000)).toBe("3:30");
    expect(formatDuration(60000)).toBe("1:00");
    expect(formatDuration(0)).toBe("0:00");
    expect(formatDuration(5000)).toBe("0:05");
  });
});

describe("formatFollowers", () => {
  it("formats millions", () => {
    expect(formatFollowers(5200000)).toBe("5.2M");
    expect(formatFollowers(1000000)).toBe("1.0M");
  });

  it("formats thousands", () => {
    expect(formatFollowers(3800)).toBe("3.8K");
    expect(formatFollowers(1000)).toBe("1.0K");
  });

  it("returns raw number for values under 1000", () => {
    expect(formatFollowers(500)).toBe("500");
    expect(formatFollowers(0)).toBe("0");
  });
});

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b", "c")).toBe("a b c");
  });

  it("filters out falsy values", () => {
    expect(cn("a", false, "b", undefined, null, "c")).toBe("a b c");
  });
});

describe("truncate", () => {
  it("truncates long strings", () => {
    expect(truncate("Hello World", 5)).toBe("Hello...");
  });

  it("does not truncate short strings", () => {
    expect(truncate("Hi", 5)).toBe("Hi");
  });
});
