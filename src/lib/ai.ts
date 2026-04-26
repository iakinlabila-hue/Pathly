import OpenAI from 'openai';
import { z } from 'zod';

import { getAiConfig, publicEnv } from '@/lib/env';
import type { AssessmentInput, CareerReportPayload, LearningTimeline } from '@/lib/types';
import { splitList } from '@/lib/utils';

const recommendedPathSchema = z.object({
  career_path: z.string(),
  fit_score: z.number(),
  why_it_fits: z.string(),
  existing_strengths: z.array(z.string()),
  skills_to_build: z.array(z.string()),
  tools_to_learn: z.array(z.string()),
  entry_level_roles: z.array(z.string()),
  difficulty_level: z.string(),
  estimated_time_to_readiness: z.string(),
  first_step: z.string(),
});

const roadmapWeekSchema = z.object({
  week: z.string(),
  theme: z.string(),
  learning_goals: z.array(z.string()),
  tasks: z.array(z.string()),
  practical_exercise: z.string(),
  expected_output: z.string(),
  completion_metric: z.string(),
});

const reportSchema = z.object({
  career_clarity_summary: z.string(),
  career_confusion_diagnosis: z.string(),
  recommended_paths: z.array(recommendedPathSchema).min(3),
  best_fit_path: z.object({
    career_path: z.string(),
    reason: z.string(),
  }),
  skill_gap_report: z.object({
    current_skills: z.array(z.string()),
    transferable_skills: z.array(z.string()),
    missing_core_skills: z.array(z.string()),
    missing_tools: z.array(z.string()),
    missing_portfolio_proof: z.array(z.string()),
    priority_skills: z.array(z.string()),
    skills_to_ignore_for_now: z.array(z.string()),
    biggest_gap: z.string(),
  }),
  career_roadmap: z.array(roadmapWeekSchema).min(4),
  portfolio_project: z.object({
    project_title: z.string(),
    project_brief: z.string(),
    skills_practiced: z.array(z.string()),
    tools_needed: z.array(z.string()),
    deliverables: z.array(z.string()),
    submission_checklist: z.array(z.string()),
    portfolio_description: z.string(),
  }),
  next_best_action: z.string(),
});

const fallbackPaths = ['Data Analyst', 'Product Designer', 'Customer Success Specialist'];

function dedupe(items: string[]) {
  return Array.from(new Set(items.filter(Boolean)));
}

function getWeekCount(timeline: LearningTimeline) {
  if (timeline === '60 days') {
    return 8;
  }

  if (timeline === '90 days') {
    return 12;
  }

  return 4;
}

function getCandidatePaths(input: AssessmentInput) {
  const fromUser = splitList(input.career_paths_considered);
  return dedupe([...fromUser, ...fallbackPaths]).slice(0, 3);
}

function inferStrengths(input: AssessmentInput) {
  return dedupe([
    ...splitList(input.strengths),
    ...splitList(input.current_skills).slice(0, 3),
    ...splitList(input.enjoys_doing).slice(0, 2),
  ]).slice(0, 5);
}

function inferMissingSkills(path: string) {
  const map: Record<string, { skills: string[]; tools: string[]; roles: string[] }> = {
    'Data Analyst': {
      skills: ['Data cleaning', 'SQL querying', 'Dashboard storytelling'],
      tools: ['Excel', 'SQL', 'Power BI'],
      roles: ['Junior Data Analyst', 'Reporting Analyst', 'Business Intelligence Intern'],
    },
    'Product Designer': {
      skills: ['User research', 'Wireframing', 'Case study writing'],
      tools: ['Figma', 'Notion', 'Maze'],
      roles: ['Junior Product Designer', 'UX Designer Intern', 'UI Designer'],
    },
    'Customer Success Specialist': {
      skills: ['Stakeholder communication', 'Onboarding design', 'Retention analysis'],
      tools: ['HubSpot', 'Notion', 'Loom'],
      roles: ['Customer Success Associate', 'Support Specialist', 'Implementation Coordinator'],
    },
  };

  return map[path] || map['Data Analyst'];
}

function buildRoadmap(bestFit: string, timeline: LearningTimeline): CareerReportPayload['career_roadmap'] {
  const weekCount = getWeekCount(timeline);
  const focus = inferMissingSkills(bestFit);
  const roadmap = Array.from({ length: weekCount }, (_, index) => {
    const weekNumber = index + 1;
    const skill = focus.skills[index % focus.skills.length];
    const tool = focus.tools[index % focus.tools.length];

    return {
      week: `Week ${weekNumber}`,
      theme: `${skill} foundation`,
      learning_goals: [
        `Understand the basics of ${skill.toLowerCase()} for ${bestFit}`,
        `Use ${tool} to create a practical output`,
      ],
      tasks: [
        `Audit your current knowledge and identify what you already know about ${skill.toLowerCase()}`,
        `Complete one focused practice session using ${tool}`,
        `Publish or document one small proof-of-work artifact for this week's theme`,
      ],
      practical_exercise: `Create a mini ${bestFit.toLowerCase()} artifact that demonstrates ${skill.toLowerCase()}.`,
      expected_output: `One documented output showing ${skill.toLowerCase()} progress in ${tool}.`,
      completion_metric: 'All three tasks completed and the weekly output documented.',
    };
  });

  return roadmap;
}

function buildMockReport(input: AssessmentInput): CareerReportPayload {
  const candidatePaths = getCandidatePaths(input);
  const strengths = inferStrengths(input);
  const currentSkills = dedupe(splitList(input.current_skills));
  const toolsKnown = dedupe(splitList(input.tools_known));
  const bestFit = candidatePaths[0] || fallbackPaths[0];
  const roadmap = buildRoadmap(bestFit, input.learning_timeline);

  const recommendedPaths = candidatePaths.map((path, index) => {
    const profile = inferMissingSkills(path);

    return {
      career_path: path,
      fit_score: 88 - index * 7,
      why_it_fits: `${path} matches the user's strengths in ${strengths.slice(0, 2).join(' and ') || 'communication and learning'} and aligns with the stated goal of ${input.career_goal || 'finding a practical direction'}.`,
      existing_strengths: strengths,
      skills_to_build: profile.skills,
      tools_to_learn: dedupe([...profile.tools, ...toolsKnown]).slice(0, 3),
      entry_level_roles: profile.roles,
      difficulty_level: index === 0 ? 'Moderate' : index === 1 ? 'Moderate to high' : 'Moderate',
      estimated_time_to_readiness: input.learning_timeline,
      first_step: `Start by completing a fundamentals exercise in ${profile.tools[0]} and documenting what you learn.`,
    };
  });

  return {
    career_clarity_summary: `${input.full_name} needs a narrower career direction, not more scattered learning. The strongest match is ${bestFit}, with adjacent options in ${candidatePaths.slice(1).join(' and ')}.`,
    career_confusion_diagnosis: 'The user has interest and effort, but their current path is fragmented across too many options without a clear decision framework or proof-of-work plan.',
    recommended_paths: recommendedPaths,
    best_fit_path: {
      career_path: bestFit,
      reason: `${bestFit} offers the clearest overlap between existing strengths, realistic entry pathways, and the user’s preferred work style and market goals.`,
    },
    skill_gap_report: {
      current_skills: currentSkills,
      transferable_skills: dedupe([...strengths, 'Communication', 'Self-management']).slice(0, 6),
      missing_core_skills: inferMissingSkills(bestFit).skills,
      missing_tools: inferMissingSkills(bestFit).tools.filter((tool) => !toolsKnown.includes(tool)),
      missing_portfolio_proof: [
        `A beginner-friendly ${bestFit.toLowerCase()} case study`,
        'One documented practical exercise',
        'A portfolio-ready summary of the chosen learning path',
      ],
      priority_skills: inferMissingSkills(bestFit).skills,
      skills_to_ignore_for_now: ['Advanced theory without projects', 'Unrelated certification stacking'],
      biggest_gap: `The biggest gap is practical proof of work in ${bestFit}.`,
    },
    career_roadmap: roadmap,
    portfolio_project: {
      project_title: `${bestFit} Starter Project`,
      project_brief: `Create a small, realistic project that demonstrates the core workflow of a junior ${bestFit.toLowerCase()}.`,
      skills_practiced: inferMissingSkills(bestFit).skills,
      tools_needed: inferMissingSkills(bestFit).tools,
      deliverables: ['Project brief', 'Work file or live link', 'Reflection summary', 'Portfolio-ready write-up'],
      submission_checklist: ['Problem defined clearly', 'Process documented', 'Output shared', 'Lessons learned added'],
      portfolio_description: `This project demonstrates early-stage readiness for ${bestFit} through a practical output, documented process, and clear learning reflection.`,
    },
    next_best_action: `Commit to ${bestFit} for the next ${input.learning_timeline}, complete Week 1, and publish your first proof-of-work output.`,
  };
}

function buildPrompt(input: AssessmentInput) {
  return `You are ${publicEnv.appName} AI, an expert career strategist, skill gap analyst, recruiter, and career coach.

Your job is to help users who are confused about their career direction.

Analyze the user’s background, education, skills, interests, work experience, strengths, weaknesses, career goals, and career options they are considering.

Your output should help the user understand:
1. Which career paths fit them best
2. Why those paths fit
3. What skills they already have
4. What skills they are missing
5. What tools they need to learn
6. What proof of work they need to build
7. What tasks they should complete weekly
8. What their next best action should be

User details:
Full name: ${input.full_name}
Current career status: ${input.career_status}
Education level: ${input.education_level}
Course studied: ${input.course_studied}
Current role: ${input.current_role}
Work experience: ${input.work_experience}
Current skills: ${input.current_skills}
Tools known: ${input.tools_known}
Things they enjoy doing: ${input.enjoys_doing}
Things they dislike doing: ${input.dislikes_doing}
Strengths: ${input.strengths}
Weaknesses: ${input.weaknesses}
Career paths being considered: ${input.career_paths_considered}
Preferred work style: ${input.preferred_work_style}
Income goal: ${input.income_goal}
Preferred job market: ${input.job_market}
Learning timeline: ${input.learning_timeline}
Hours available weekly: ${input.hours_available}
Learning budget: ${input.learning_budget}
Career goal: ${input.career_goal}
CV/Profile text: ${input.cv_text}
LinkedIn/Profile text: ${input.linkedin_text}

Return valid JSON only in this exact structure:

{
  "career_clarity_summary": "",
  "career_confusion_diagnosis": "",
  "recommended_paths": [
    {
      "career_path": "",
      "fit_score": 0,
      "why_it_fits": "",
      "existing_strengths": [],
      "skills_to_build": [],
      "tools_to_learn": [],
      "entry_level_roles": [],
      "difficulty_level": "",
      "estimated_time_to_readiness": "",
      "first_step": ""
    }
  ],
  "best_fit_path": {
    "career_path": "",
    "reason": ""
  },
  "skill_gap_report": {
    "current_skills": [],
    "transferable_skills": [],
    "missing_core_skills": [],
    "missing_tools": [],
    "missing_portfolio_proof": [],
    "priority_skills": [],
    "skills_to_ignore_for_now": [],
    "biggest_gap": ""
  },
  "career_roadmap": [
    {
      "week": "",
      "theme": "",
      "learning_goals": [],
      "tasks": [],
      "practical_exercise": "",
      "expected_output": "",
      "completion_metric": ""
    }
  ],
  "portfolio_project": {
    "project_title": "",
    "project_brief": "",
    "skills_practiced": [],
    "tools_needed": [],
    "deliverables": [],
    "submission_checklist": [],
    "portfolio_description": ""
  },
  "next_best_action": ""
}

Rules:
- Recommend 3 realistic career paths.
- Choose one best-fit path.
- Be practical, not motivational.
- Do not recommend random courses.
- Focus on clarity, skill gaps, tasks, and proof of work.
- If the user has no experience, use their education, interests, strengths, and available time.
- Make the roadmap fit the selected learning timeline.
- Make tasks specific and actionable.
- Include portfolio proof where possible.
- Keep the language clear and beginner-friendly.
- Do not return markdown.
- Return JSON only.`;
}

function cleanJsonResponse(payload: string) {
  return payload.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
}

async function requestOpenAiReport(input: AssessmentInput) {
  const config = getAiConfig();

  if (!config.apiKey) {
    throw new Error('Missing OPENAI_API_KEY');
  }

  const client = new OpenAI({
    apiKey: config.apiKey,
    baseURL: config.baseUrl || undefined,
  });

  const completion = await client.chat.completions.create({
    model: config.model,
    response_format: { type: 'json_object' },
    temperature: 0.4,
    messages: [
      {
        role: 'system',
        content:
          'You generate strict JSON career reports. Return valid JSON only with no markdown or commentary.',
      },
      {
        role: 'user',
        content: buildPrompt(input),
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error('AI provider returned an empty response.');
  }

  return reportSchema.parse(JSON.parse(cleanJsonResponse(content))) as CareerReportPayload;
}

export async function generateCareerReport(input: AssessmentInput) {
  const config = getAiConfig();

  if (config.provider !== 'openai') {
    return buildMockReport(input);
  }

  try {
    return await requestOpenAiReport(input);
  } catch {
    return buildMockReport(input);
  }
}