// Builds a URL for a file in /public that works at the domain root and under a sub-path (e.g. GitHub Pages).
export const publicUrl = (path) => `${process.env.PUBLIC_URL}/${path.replace(/^\//, "")}`;

export const RESUME_URL = publicUrl("Vishnukumar_Resume.pdf");
