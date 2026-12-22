import { MediaPicker } from '@mosetta/media-picker';
import '@mosetta/media-picker/styles.css';
import { defineEditorSide, useSettingsDraft, useThemeVariables } from '@mosetta/react/editor';
import { StylerForm } from '@mosetta/ui';
import '@mosetta/ui/base.css';
import '@mosetta/ui/input.css';
import '@mosetta/ui/typography.css';
import '@mosetta/ui/form.css';
import '@mosetta/ui/styler.css';
import { IVideoSettings, VIDEO_PARTS } from './videoCommon';

export default defineEditorSide({
  // the default has no video — the preview would be a dashed box; the form explains itself
  preview: 'self',
  Component() {
    const { draft, update } = useSettingsDraft<IVideoSettings>();
    const themeVariables = useThemeVariables();
    const src = typeof draft.src === 'string' ? draft.src : '';
    const poster = typeof draft.poster === 'string' ? draft.poster : '';
    const flag = (key: 'controls' | 'autoplay' | 'loop' | 'muted' | 'rounded', label: string) => (
      <label className="dui:flex dui:items-center dui:gap-2 dui:text-sm">
        <input type="checkbox"
               data-field={key}
               checked={Boolean(draft[key])}
               onChange={(e) => update({ [key]: e.target.checked })} />
        {label}
      </label>
    );
    return (
      <div className="dui-root">
        <MediaPicker kind="video"
                     field="src"
                     label="Video reference or URL"
                     allowPublish
                     value={src}
                     onChange={(next) => update({ src: next })} />
        <MediaPicker kind="image"
                     field="poster"
                     label="Poster reference or URL (shown before it plays)"
                     allowPublish
                     value={poster}
                     onChange={(next) => update({ poster: next })} />
        {flag('controls', 'Show the player controls')}
        {flag('autoplay', 'Start by itself (always muted)')}
        {flag('loop', 'Play in a loop')}
        {flag('muted', 'Muted')}
        {flag('rounded', 'Rounded corners')}
        <StylerForm variables={themeVariables}
                    parts={VIDEO_PARTS}
                    value={draft.styles}
                    onChange={(styles) => update({ styles })} />
      </div>
    );
  },
});
