import { MediaPicker } from '@mosetta/media-picker';
import '@mosetta/media-picker/styles.css';
import { defineEditorSide, useSettingsDraft, useThemeVariables } from '@mosetta/react/editor';
import { FormLabel, Input, StylerForm } from '@mosetta/ui';
import '@mosetta/ui/base.css';
import '@mosetta/ui/input.css';
import '@mosetta/ui/typography.css';
import '@mosetta/ui/form.css';
import '@mosetta/ui/styler.css';
import { IImageSettings, IMAGE_PARTS } from './imageCommon';

export default defineEditorSide<IImageSettings>({
  // stands on its own with its default settings — the common preview says everything
  preview: 'self',
  // the block's states worth seeing side by side — its page in the workbench shows each live
  variants: [
    { name: 'Square corners', settings: { rounded: false } },
  ],
  Component() {
    const { draft, update } = useSettingsDraft<IImageSettings>();
    const themeVariables = useThemeVariables();
    const src = typeof draft.src === 'string' ? draft.src : '';
    const alt = typeof draft.alt === 'string' ? draft.alt : '';
    return (
      <div className="dui-root">
        <MediaPicker kind="image"
                     field="src"
                     label="Image reference or URL"
                     allowPublish
                     value={src}
                     onChange={(next, meta) => update({
                       src: next,
                       ...(meta?.alt && !alt ? { alt: meta.alt } : {}),
                     })} />
        <FormLabel>Alt text</FormLabel>
        <Input value={alt}
               data-field="alt"
               onChange={(e) => update({ alt: e.target.value })} />
        <label className="dui:flex dui:items-center dui:gap-2 dui:text-sm">
          <input type="checkbox"
                 data-field="rounded"
                 checked={Boolean(draft.rounded)}
                 onChange={(e) => update({ rounded: e.target.checked })} />
          Rounded corners
        </label>
        <StylerForm variables={themeVariables}
                    parts={IMAGE_PARTS}
                    value={draft.styles}
                    onChange={(styles) => update({ styles })} />
      </div>
    );
  },
});
