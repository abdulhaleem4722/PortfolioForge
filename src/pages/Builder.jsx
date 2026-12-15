import TemplateSwitcher from '../components/builder/TemplateSwitcher'
import PersonalForm from '../components/builder/PersonalForm'
import SkillsForm from '../components/builder/SkillsForm'
import ProjectsForm from '../components/builder/ProjectsForm'
import EducationForm from '../components/builder/EducationForm'
import SocialForm from '../components/builder/SocialForm'
import ResetButton from '../components/builder/ResetButton'
import PreviewCard from '../components/PreviewCard'
import DownloadButton from '../components/DownloadButton'
import ExperienceForm from '../components/builder/ExperienceForm'

export default function Builder() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Portfolio Builder</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Fill in the sections below and watch your portfolio take shape in real time.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: forms */}
        <div className="space-y-6">
          <TemplateSwitcher />
          <PersonalForm />
          <SkillsForm />
          <ProjectsForm />
          <ExperienceForm />
          <EducationForm />
          <SocialForm />
          <ResetButton />
        </div>

        {/* Right: live preview */}
        <div className="lg:sticky lg:top-24 self-start">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Live Preview
            </h2>
            <DownloadButton />
          </div>
          <PreviewCard embedded />
        </div>
      </div>
    </main>
  )
}