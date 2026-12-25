import { FolderPlus, ListChecks, Rocket } from 'lucide-react'
import { Button } from './ui/button'
import logoUrl from '../assets/logo.png'

const STEPS: Array<{ icon: typeof FolderPlus; title: string }> = [
  { icon: FolderPlus, title: '添加项目' },
  { icon: ListChecks, title: '勾选变体' },
  { icon: Rocket, title: '入队构建' }
]

/** 没有任何项目时的引导：只说第一步该干什么，不摆空面板和用不上的环境卡 */
export function GuideCard({
  onAdd,
  dragging
}: {
  onAdd: () => void
  dragging: boolean
}): React.JSX.Element {
  return (
    <section className={`card-shell guide${dragging ? ' guide--dragging' : ''}`}>
      <div className="card-core card-core--pad guide__core">
        <img className="guide__logo" src={logoUrl} alt="" width={48} height={48} />
        <h2 className="guide__title">先添加一个 Android 项目</h2>

        <ol className="guide__steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="guide__step">
              <span className="guide__step-index tabular">{index + 1}</span>
              <span className="guide__step-icon" aria-hidden="true">
                <step.icon size={16} />
              </span>
              <span className="guide__step-text">
                <span className="guide__step-title">{step.title}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="guide__actions">
          <Button  variant="outline" onClick={onAdd}>
            <FolderPlus size={16} aria-hidden="true" />
            选择项目目录
          </Button>
          <span className="guide__hint">{dragging ? '松手即添加' : '或把项目文件夹拖到这里'}</span>
        </div>
      </div>
    </section>
  )
}
