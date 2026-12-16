import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnQuiz — Học điều mới, theo cách của bạn",
  description: "Khám phá môn học, luyện tập với bài kiểm tra và xem lại đáp án cùng LearnQuiz.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
