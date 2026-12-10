import React from "react";
import { NewspaperIcon, EnvelopeIcon, MapPinIcon, ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import GithubIcon from "./icons/github.svg";
import LinkedIcon from "./icons/linkedin.svg";
import profilepic from "./profilepic.webp";

// Served from public/resume.pdf. Replace that file to update the resume.
const RESUME_URL = "/resume.pdf";
const RESUME_FILENAME = "Nick_Hranitz_Resume.pdf";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import StackChips from "./StackChips";
import ThemeToggle from "../themeToggle/ThemeToggle";

interface Props {
  updateTheme: Function;
  checked: boolean;
}

export default function Side({ updateTheme, checked }: Props) {
  return (
    <div className="rounded-xl bg-slate-200 dark:bg-slate-700 p-4 h-fit mb-4 mr-4 ml-4 flex flex-col gap-4">

      {/* Avatar with availability dot */}
      <div className="flex justify-center md:justify-start">
        <div className="relative inline-block">
          <img
            className="rounded-xl"
            src={profilepic}
            height="200"
            width="200"
            alt="Nick Hranitz profile photo"
          />
        </div>
      </div>

      {/* Name + Title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-800 dark:text-white leading-tight">
          Nick Hranitz
        </h1>
        <p className="text-sm text-purple-500 dark:text-purple-400 font-medium mt-0.5">
          Senior Frontend Engineer
        </p>
      </div>

      {/* Bio */}
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-l-2 border-slate-400 dark:border-slate-500 pl-3">
        10+ years building scalable web apps across media, freight, telecom, and logistics. Led teams, managed clients, and shipped across the full dev lifecycle.
      </p>

      {/* Location + Contact */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
          <span>Hudson Valley, NY</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <EnvelopeIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
          <a
            href="mailto:nhranitz@gmail.com"
            className="text-purple-500 dark:text-purple-400 hover:underline"
          >
            Contact me
          </a>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="flex flex-col gap-1.5">
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
          download={RESUME_FILENAME}
          className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
        >
          <ArrowDownTrayIcon aria-hidden="true" className="h-4 w-4" />
          Download Resume
        </a>
        <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green-500" />
          Open to opportunities
        </p>
      </div>

      <hr className="border-slate-300 dark:border-slate-600" />

      {/* Tech stack chips */}
      <StackChips />

      <hr className="border-slate-300 dark:border-slate-600" />

      {/* Theme toggle */}
      <ThemeToggle updateTheme={updateTheme} checked={checked} />

      <hr className="border-slate-300 dark:border-slate-600" />

      {/* Social links */}
      <div className="flex justify-between mx-4">
        <a
          id="github"
          aria-label="GitHub profile (opens in a new tab)"
          data-tooltip-id="github-tip"
          href="https://github.com/Deadeye07"
          target="_blank"
          rel="noreferrer"
        >
          <GithubIcon aria-hidden="true" className="h-8 w-8 fill-slate-600 dark:fill-white" />
        </a>
        <a
          id="linkedin"
          aria-label="LinkedIn profile (opens in a new tab)"
          data-tooltip-id="linkedin-tip"
          href="https://www.linkedin.com/in/nicholas-hranitz/"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedIcon aria-hidden="true" className="h-8 w-8 fill-slate-600 dark:fill-white" />
        </a>
        <a
          id="resume"
          aria-label="Resume PDF (opens in a new tab)"
          data-tooltip-id="resume-tip"
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
        >
          <NewspaperIcon aria-hidden="true" className="h-8 w-8 fill-slate-600 dark:fill-white" />
        </a>
      </div>
      <Tooltip id="github-tip" content="Github" />
      <Tooltip id="linkedin-tip" content="LinkedIn" />
      <Tooltip id="resume-tip" content="Resume" />

    </div>
  );
}
