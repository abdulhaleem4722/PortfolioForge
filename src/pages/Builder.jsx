import TemplateSwitcher from '../components/builder/TemplateSwitcher'
import PersonalForm from '../components/builder/PersonalForm'
import SkillsForm from '../components/builder/SkillsForm'
import ProjectsForm from '../components/builder/ProjectsForm'
import EducationForm from '../components/builder/EducationForm'
import SocialForm from '../components/builder/SocialForm'
import ResetButton from '../components/builder/ResetButton'
import PreviewCard from '../components/PreviewCard'

export default function Builder() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 grid gap-8 lg:grid-cols-2">
      {/* Left: forms */}
      <div className="space-y-6">
        <TemplateSwitcher />
        <PersonalForm />
        <SkillsForm />
        <ProjectsForm />
        <EducationForm />
        <SocialForm />
        <ResetButton />
      </div>

      {/* Right: live preview */}
      <div className="lg:sticky lg:top-24 self-start">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Live Preview
        </h2>
        <PreviewCard />
      </div>
    </main>
  )
}