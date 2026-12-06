export type GitHubSourceSnapshotResult =
  | { ok: true; content: string; sourceType: "direct" | "batch"; sourceBlobSha: string | null; bytes: number; lines: number }
  | { ok: false; message: string };

export function readGithubSourceSnapshot(args: {
  archiveRoot?: string;
  repoName: string;
  fullName: string;
  relativePath: string;
  allowedPaths?: string[];
  batchFiles?: string[];
  maxBytes?: number;
}): Promise<GitHubSourceSnapshotResult>;
