<script setup lang="ts">
import '../../../styles/main.css';
import '../../../styles/svgSeq.css';

import { highlightMessages, highlightParticipants, highlightActivations } from './svgHighlightUtils';
import { ref } from 'vue';
import { useSvgHighlighting } from './useSvgHighlighting';

const applyHighlightEffect = (svgBodyElement: SVGSVGElement, svgHeaderElement: SVGSVGElement, radioValue: string) => {
    if (radioValue === '1') {
        highlightMessages(svgBodyElement, [1, 2]);
        highlightParticipants(svgBodyElement, svgHeaderElement, [1, 3]);
        highlightActivations(svgBodyElement, []);
    } else if (radioValue === '2') {
        highlightMessages(svgBodyElement, [3, 4, 5]);
        highlightParticipants(svgBodyElement, svgHeaderElement, [1, 3]);
        highlightActivations(svgBodyElement, []);
    } else if (radioValue === '3') {
        highlightMessages(svgBodyElement, [6, 7]);
        highlightParticipants(svgBodyElement, svgHeaderElement, [1, 3]);
        highlightActivations(svgBodyElement, []);
    } else if (radioValue === '4') {
        highlightMessages(svgBodyElement, [8]);
        highlightParticipants(svgBodyElement, svgHeaderElement, [1, 3]);
        highlightActivations(svgBodyElement, []);
    }
};

const containerEl = ref<HTMLDivElement | null>(null);
const radioValue = ref('1');

useSvgHighlighting(containerEl, radioValue, applyHighlightEffect);

</script>
<template>
    <div ref="containerEl">
        <div class="steps-radio-container">
            <input type="radio" name="steps-radio" value="1" v-model="radioValue" />
            <input type="radio" name="steps-radio" value="2" v-model="radioValue" />
            <input type="radio" name="steps-radio" value="3" v-model="radioValue" />
            <input type="radio" name="steps-radio" value="4" v-model="radioValue" />
        </div>
        <div class="svg-header">
            <!-- @svg-header -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -10 710 10" style="max-width: 710px; ;--actorhatch-url:url(#actorhatch-w2l2qhpe6e);--arrowhead-url:url(#arrowhead-w2l2qhpe6e);--sequencenumber-url:url(#sequencenumber-w2l2qhpe6e);"><defs><pattern id="actorhatch-w2l2qhpe6e" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)"><line x1="0" y="0" x2="0" y2="8"/></pattern><marker id="arrowhead-w2l2qhpe6e" markerUnits="userSpaceOnUse" orient="auto-start-reverse" refX="0" markerWidth="32" markerHeight="24" refY="7.5"><path d="M 0 0 L 14 5 L 0 10 z" transform="scale(1.5)"/></marker><marker id="sequencenumber-w2l2qhpe6e" refX="6" refY="6" markerWidth="12" markerHeight="12" orient="auto"><circle cx="6" cy="6" r="6"/></marker></defs><g class="participant participant-3" transform="translate(0,5)"><g id="root-2"><rect x="460" y="0" width="150" height="65" name="back" rx="3" ry="3" class="actor actor-top"/><text x="535" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="535" dy="0">Backend Rust</tspan></text></g></g><g class="participant participant-2" transform="translate(0,5)"><g id="root-1"><rect x="230" y="0" width="150" height="65" name="ghost" rx="3" ry="3" class="actor actor-top"/><text x="305" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="305" dy="0">Ghost</tspan></text></g></g><g class="participant participant-1" transform="translate(0,5)"><g id="root-0"><rect x="0" y="0" width="150" height="65" name="front" rx="3" ry="3" class="actor actor-top"/><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="75" dy="0">Frontend JS</tspan></text></g></g></svg>
        </div>  
        <div class="svg-body">
            <!-- @svg-body -->
             <svg id="my-svg" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="max-width: 710px; ;--actorhatch-url:url(#actorhatch-hlcoxyo2un);--arrowhead-url:url(#arrowhead-hlcoxyo2un);--sequencenumber-url:url(#sequencenumber-hlcoxyo2un);" viewBox="-50 -10 710 708" role="graphics-document document" aria-roledescription="sequence"><defs><pattern id="actorhatch-hlcoxyo2un" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)"><line x1="0" y="0" x2="0" y2="8"/></pattern><marker id="arrowhead-hlcoxyo2un" markerUnits="userSpaceOnUse" orient="auto-start-reverse" refX="0" markerWidth="32" markerHeight="24" refY="7.5"><path d="M 0 0 L 14 5 L 0 10 z" transform="scale(1.5)"/></marker><marker id="sequencenumber-hlcoxyo2un" refX="6" refY="6" markerWidth="12" markerHeight="12" orient="auto"><circle cx="6" cy="6" r="6"/></marker></defs><g class="participant participant-3" transform="translate(0,5)"><line id="actor2" x1="535" y1="65" x2="535" y2="617" class="actor-line 200" stroke-width="0.5px" name="back"/><g id="root-2"><rect x="460" y="0" width="150" height="65" name="back" rx="3" ry="3" class="actor actor-top"/><text x="535" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="535" dy="0">Backend Rust</tspan></text></g></g><g class="participant participant-2" transform="translate(0,5)"><line id="actor1" x1="305" y1="65" x2="305" y2="617" class="actor-line 200" stroke-width="0.5px" name="ghost"/><g id="root-1"><rect x="230" y="0" width="150" height="65" name="ghost" rx="3" ry="3" class="actor actor-top"/><text x="305" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="305" dy="0">Ghost</tspan></text></g></g><g class="participant participant-1" transform="translate(0,5)"><line id="actor0" x1="75" y1="65" x2="75" y2="617" class="actor-line 200" stroke-width="0.5px" name="front"/><g id="root-0"><rect x="0" y="0" width="150" height="65" name="front" rx="3" ry="3" class="actor actor-top"/><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="75" dy="0">Frontend JS</tspan></text></g></g><g class="participant participant-3" transform="translate(0,185)"><rect x="460" y="437" width="150" height="65" name="back" rx="3" ry="3" class="actor actor-bottom"/><text x="535" y="469.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="535" dy="0">Backend Rust</tspan></text></g><g class="participant participant-2" transform="translate(0,185)"><rect x="230" y="437" width="150" height="65" name="ghost" rx="3" ry="3" class="actor actor-bottom"/><text x="305" y="469.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="305" dy="0">Ghost</tspan></text></g><g class="participant participant-1" transform="translate(0,185)"><rect x="0" y="437" width="150" height="65" name="front" rx="3" ry="3" class="actor actor-bottom"/><text x="75" y="469.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box"><tspan x="75" dy="0">Frontend JS</tspan></text></g><g class="message message-1" transform="translate(0,25)"><text x="304" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">invoke command : initial import</text><line x1="76" y1="109" x2="510" y2="109" class="messageLine0 arrow arrow-right" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="76" y1="109" x2="76" y2="109" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="76" y="113" text-anchor="middle" class="sequenceNumber">1</text></g><g class="message message-2" transform="translate(0,45)"><text x="307" y="124" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">command response : import started</text><line x1="534" y1="153" x2="100" y2="153" class="messageLine1 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="153" x2="534" y2="153" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="157" text-anchor="middle" class="sequenceNumber">2</text></g><g class="message message-3" transform="translate(0,65)"><text x="307" y="168" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">event : chunk 1</text><line x1="534" y1="197" x2="100" y2="197" class="messageLine0 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="197" x2="534" y2="197" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="201" text-anchor="middle" class="sequenceNumber">3</text></g><g class="message message-4" transform="translate(0,85)"><text x="307" y="212" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">event : chunk 2</text><line x1="534" y1="241" x2="100" y2="241" class="messageLine0 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="241" x2="534" y2="241" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="245" text-anchor="middle" class="sequenceNumber">4</text></g><g class="message message-5" transform="translate(0,105)"><text x="307" y="256" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">event : import end</text><line x1="534" y1="285" x2="100" y2="285" class="messageLine0 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="285" x2="534" y2="285" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="289" text-anchor="middle" class="sequenceNumber">5</text></g><g class="message message-6" transform="translate(0,125)"><text x="304" y="300" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">invoke command : watch changes</text><line x1="76" y1="329" x2="510" y2="329" class="messageLine0 arrow arrow-right" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="76" y1="329" x2="76" y2="329" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="76" y="333" text-anchor="middle" class="sequenceNumber">6</text></g><g class="message message-7" transform="translate(0,145)"><text x="307" y="344" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">command response : watch started</text><line x1="534" y1="373" x2="100" y2="373" class="messageLine1 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="373" x2="534" y2="373" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="377" text-anchor="middle" class="sequenceNumber">7</text></g><g class="message message-8" transform="translate(0,165)"><text x="307" y="388" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em">event : change detected</text><line x1="534" y1="417" x2="100" y2="417" class="messageLine0 arrow arrow-left" stroke-width="2" marker-end="url(#arrowhead-hlcoxyo2un)"/><line x1="534" y1="417" x2="534" y2="417" stroke-width="0" marker-start="url(#sequencenumber-hlcoxyo2un)" class="sequenceCircle"/><text x="534" y="421" text-anchor="middle" class="sequenceNumber">8</text></g></svg>
        </div>
    </div>
</template>
<style scoped>
.steps-radio-container {
    top: 220px;
    left: calc(3.5rem + 20px);
}

.svg-body {
    display: flex;
    justify-content: center;

    > svg {
        width: 600px;

        g.participant-2 {
            display: none;
        }
    }
}

.svg-header {
    display: none;
}
</style>









