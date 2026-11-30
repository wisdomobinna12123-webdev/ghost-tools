import { Link, Route, Routes, useLocation } from "react-router-dom";
import { GhostShell } from "./shell.jsx";
import { HomePage } from "./pages/Home.jsx";
import { NotFoundPage } from "./pages/NotFound.jsx";
import { JsonFormatter } from "./pages/JsonFormatter.jsx";
import { FolderGenerator } from "./pages/FolderGenerator.jsx";
import { CodeFormatter } from "./pages/CodeFormatter.jsx";
import { PasswordGenerator } from "./pages/PasswordGenerator.jsx";
import { QrGenerator } from "./pages/QrGenerator.jsx";
import { WordCounter } from "./pages/WordCounter.jsx";
import { CaseConverter } from "./pages/CaseConverter.jsx";
import { ColorPicker } from "./pages/ColorPicker.jsx";
import { LoremIpsum } from "./pages/LoremIpsum.jsx";
import { Base64Tool } from "./pages/Base64Tool.jsx";
import { UuidGenerator } from "./pages/UuidGenerator.jsx";
import { MarkdownPreviewer } from "./pages/MarkdownPreviewer.jsx";
import { UrlEncoder } from "./pages/UrlEncoder.jsx";
import { TextDiffChecker } from "./pages/TextDiffChecker.jsx";
import { RegexTester } from "./pages/RegexTester.jsx";
import { TimestampConverter } from "./pages/TimestampConverter.jsx";
import { ImageCompressor } from "./pages/ImageCompressor.jsx";
import { TextReverser } from "./pages/TextReverser.jsx";
import { AgeCalculator } from "./pages/AgeCalculator.jsx";
import { BmiCalculator } from "./pages/BmiCalculator.jsx";

/** @param {{ to: string, className?: string, children: import("react").ReactNode, onClick?: () => void }} props */
export function RouterLink({ to, className, children, onClick }) {
  if (to.includes("#")) {
    return (
      <a href={to} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export function App() {
  const location = useLocation();
  return (
    <GhostShell path={location.pathname} LinkImpl={RouterLink}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tool/json-formatter" element={<JsonFormatter />} />
        <Route path="/tool/folder-generator" element={<FolderGenerator />} />
        <Route path="/tool/code-formatter" element={<CodeFormatter />} />
        <Route path="/tool/password-generator" element={<PasswordGenerator />} />
        <Route path="/tool/qr-generator" element={<QrGenerator />} />
        <Route path="/tool/word-counter" element={<WordCounter />} />
        <Route path="/tool/case-converter" element={<CaseConverter />} />
        <Route path="/tool/color-picker" element={<ColorPicker />} />
        <Route path="/tool/lorem-ipsum" element={<LoremIpsum />} />
        <Route path="/tool/base64" element={<Base64Tool />} />
        <Route path="/tool/uuid-generator" element={<UuidGenerator />} />
        <Route path="/tool/markdown-previewer" element={<MarkdownPreviewer />} />
        <Route path="/tool/url-encoder" element={<UrlEncoder />} />
        <Route path="/tool/text-diff" element={<TextDiffChecker />} />
        <Route path="/tool/regex-tester" element={<RegexTester />} />
        <Route path="/tool/timestamp-converter" element={<TimestampConverter />} />
        <Route path="/tool/image-compressor" element={<ImageCompressor />} />
        <Route path="/tool/text-reverser" element={<TextReverser />} />
        <Route path="/tool/age-calculator" element={<AgeCalculator />} />
        <Route path="/tool/bmi-calculator" element={<BmiCalculator />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </GhostShell>
  );
}
