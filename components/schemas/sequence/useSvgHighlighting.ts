import { watch, onMounted, Ref } from 'vue';

export function useSvgHighlighting(
  containerEl: Ref<HTMLElement | null>,
  radioValue: Ref<string>,
  applyHighlightEffect: (svgBody: SVGSVGElement, svgHeader: SVGSVGElement, radioValue: string) => void
) {
  onMounted(() => {
    // @ts-ignore - Slidev sets __SLIDEV_MODE__ to 'export' during export
    const isPresentation = typeof __SLIDEV_MODE__ === 'undefined' || __SLIDEV_MODE__ !== 'export';
    if (isPresentation) {
      const svgBodyEl = containerEl.value?.querySelector<SVGSVGElement>(':scope .svg-body > svg');
      const svgHeaderEl = containerEl.value?.querySelector<SVGSVGElement>(':scope .svg-header > svg');
      watch(radioValue, (newValue) => {
        applyHighlightEffect(svgBodyEl!, svgHeaderEl!, newValue);
      });
      applyHighlightEffect(svgBodyEl!, svgHeaderEl!, radioValue.value);
    }
  });
}
