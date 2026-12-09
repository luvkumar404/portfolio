type Contribution = {
  repo: string;
  number: number;
  title: string;
  status: "Merged" | "Open" | "Closed";
  description: string;
};

// Status reflects the review recorded on the linked pull request.
export const contributions: Contribution[] = [
  {
    repo: "Avenx-JS/avenx-js",
    number: 265,
    title: "Prevent duplicate reactive proxies",
    status: "Merged",
    description: "Reused existing proxies when assigning reactive state to prevent duplicate update notifications.",
  },
  {
    repo: "Avenx-JS/avenx-js",
    number: 262,
    title: "Ignore symbol keys in reactivity",
    status: "Merged",
    description: "Kept symbol-key mutations from triggering watchers and added regression coverage.",
  },
  {
    repo: "google-gemini/gemini-cli",
    number: 28310,
    title: "Fix the Antigravity URL in sign-in errors",
    status: "Open",
    description: "Proposed a fix for the malformed URL in the Google sign-in error message and a test for the displayed text.",
  },
  {
    repo: "kubeflow/pipelines",
    number: 15662,
    title: "Support mapping types in importer metadata",
    status: "Closed",
    description: "Proposed handling nested metadata and pipeline input references across Python mapping types.",
  },
];
