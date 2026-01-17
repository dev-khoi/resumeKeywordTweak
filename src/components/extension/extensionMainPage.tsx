import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, ScanSearch, Home, FileCheck } from "lucide-react";
import { getCurrentPageHTML } from "@/extensionService/jobDescriptionParser";

export default function ExtensionMainPage() {
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [scannerEnabled, setScannerEnabled] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setResumeUploaded(true);
      // TODO: Process the resume file
      console.log("Resume uploaded:", file.name);
    }
  };

  const asyncToggleScanner = async () => {
    setScannerEnabled(!scannerEnabled);
    console.log("working");
    // TODO: Send message to content script to toggle scanner
    const page = await getCurrentPageHTML();
    console.log("Scanner toggled:", !scannerEnabled);
  };

  const goToNormalPage = () => {
    // TODO: Navigate to normal page or disable extension mode
    console.log("Navigating to normal page");
  };

  return (
    <div className="w-[380px] h-auto bg-background">
      <Button>this button is for checking ai</Button>
      <Card className="border-0 shadow-lg">
        <CardHeader className="space-y-1 bg-gradient-to-r from-primary/10 to-primary/5">
          <CardTitle className="text-2xl font-bold text-foreground">
            ResumeKeywordTweaks
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Optimize your resume for job postings
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 pt-6">
          {/* Upload Resume Section */}
          <div className="space-y-2">
            <label
              htmlFor="resume-upload"
              className="block text-sm font-medium text-foreground">
              Upload Your Resume
            </label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="flex-1 justify-start"
                onClick={() =>
                  document.getElementById("resume-upload")?.click()
                }>
                <Upload className="mr-2 h-4 w-4" />
                {fileName || "Choose File"}
              </Button>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleResumeUpload}
              />
              {resumeUploaded && (
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <FileCheck className="h-5 w-5 text-primary" />
                </div>
              )}
            </div>
            {resumeUploaded && (
              <p className="text-xs text-muted-foreground">
                ✓ Resume loaded successfully
              </p>
            )}
          </div>

          {/* Scanner Toggle Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Keyword Scanner
            </label>
            <Button
              variant={scannerEnabled ? "default" : "secondary"}
              className="w-full"
              onClick={() => {
                asyncToggleScanner();
              }}>
              {/* disabled={!resumeUploaded} */}
              <ScanSearch className="mr-2 h-4 w-4" />
              {scannerEnabled ? "Scanner Active" : "Enable Scanner"}
            </Button>
            {!resumeUploaded && (
              <p className="text-xs text-muted-foreground">
                Upload a resume to enable scanner
              </p>
            )}
            {scannerEnabled && (
              <p className="text-xs text-primary">
                ✓ Scanning job posting for keywords...
              </p>
            )}
          </div>

          {/* Navigation Section */}
          <div className="pt-4 border-t border-border">
            <Button variant="ghost" className="w-full" onClick={goToNormalPage}>
              <Home className="mr-2 h-4 w-4" />
              Go to Normal Page
            </Button>
          </div>

          {/* Status Bar */}
          <div className="pt-2 flex items-center justify-center text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div
                className={`h-2 w-2 rounded-full ${
                  scannerEnabled ? "bg-primary animate-pulse" : "bg-muted"
                }`}
              />
              <span>{scannerEnabled ? "Active" : "Standby"}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
