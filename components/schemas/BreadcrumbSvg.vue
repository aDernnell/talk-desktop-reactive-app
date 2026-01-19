<script setup lang="ts">
import '../../styles/main.css';
import { onMounted, ref } from 'vue';

const props = defineProps<{
    highlightBlocks?: number[];
    highlightArrows?: number[];
}>();

const svgRef = ref<SVGSVGElement | null>(null);

function updateHighlights() {
    if (!svgRef.value) return;
    console.log('Updating highlights', props.highlightBlocks, props.highlightArrows);
    // Remove all highlights first
    for (let i = 1; i <= 5; i++) {
        const block = svgRef.value.querySelector(`.block-${i}`);
        block?.classList.remove('highlight');
    }
    for (let i = 1; i <= 4; i++) {
        const arrow = svgRef.value.querySelector(`.arrow-${i}to${i+1}`);
        arrow?.classList.remove('highlight');
    }
    // Add highlights
    const blocks = Array.isArray(props.highlightBlocks) ? props.highlightBlocks : [];
    const arrows = Array.isArray(props.highlightArrows) ? props.highlightArrows : [];
    blocks.forEach(i => {
        const block = svgRef.value?.querySelector(`.block-${i}`);
        block?.classList.add('highlight');
    });
    arrows.forEach(i => {
        const arrow = svgRef.value?.querySelector(`.arrow-${i}to${i+1}`);
        arrow?.classList.add('highlight');
    });
}

onMounted(updateHighlights);

</script>
<template>
    <svg
        ref="svgRef"
        class="breadcrumb"
        xmlns="http://www.w3.org/2000/svg"
        style="background: transparent; background-color: transparent"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        version="1.1"
        width="731px"
        height="91px"
        viewBox="-0.5 -0.5 731 91"
    >
        <g>
            <g class="block block-1">
                <g class="background-block">
                    <rect
                        x="0"
                        y="0"
                        width="90"
                        height="90"
                        rx="13.5"
                        ry="13.5"
                        fill="#5cafb5"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(92, 175, 181), rgb(45, 116, 122))"
                    />
                </g>
                <g class="title">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe flex-start;
                                        justify-content: unsafe center;
                                        width: 88px;
                                        height: 1px;
                                        padding-top: 7px;
                                        margin-left: 1px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 15px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            IHM
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="45"
                                y="22"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="15px"
                                text-anchor="middle"
                            >
                                IHM
                            </text>
                        </switch>
                    </g>
                </g>
                <g class="inner-block">
                    <rect
                        x="27.5"
                        y="36"
                        width="35"
                        height="40"
                        rx="5.25"
                        ry="5.25"
                        fill="#345f60"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                    />
                </g>
                <g class="inner-content">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe center;
                                        justify-content: unsafe center;
                                        width: 33px;
                                        height: 1px;
                                        padding-top: 56px;
                                        margin-left: 29px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 16px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            &lt; / &gt;
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="45"
                                y="61"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="16px"
                                text-anchor="middle"
                            >
                                &lt; / &gt;
                            </text>
                        </switch>
                    </g>
                </g>
            </g>
            <g class="block block-2">
                <g class="background-block">
                    <rect
                        x="160"
                        y="0"
                        width="90"
                        height="90"
                        rx="13.5"
                        ry="13.5"
                        fill="#5cafb5"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(92, 175, 181), rgb(45, 116, 122))"
                    />
                </g>
                <g class="title">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe flex-start;
                                        justify-content: unsafe center;
                                        width: 88px;
                                        height: 1px;
                                        padding-top: 7px;
                                        margin-left: 161px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 15px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            IndexedDB
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="205"
                                y="22"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="15px"
                                text-anchor="middle"
                            >
                                IndexedDB
                            </text>
                        </switch>
                    </g>
                </g>
                <g class="inner-block">
                    <rect
                        x="187.5"
                        y="36"
                        width="35"
                        height="40"
                        rx="5.25"
                        ry="5.25"
                        fill="#345f60"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                    />
                </g>
                <g class="inner-content">
                    <path d="M 186 36 L 225 36 L 225 75 L 186 75 Z" fill="none" stroke="none" pointer-events="all" />
                    <path
                        d="M 205.5 55.49 C 199.92 55.49 196.03 53.73 196.03 52.15 L 196.03 46.4 C 197.73 47.85 201.24 48.81 205.5 48.81 C 209.76 48.81 213.27 47.85 214.97 46.4 L 214.97 52.15 C 214.97 53.73 211.08 55.49 205.5 55.49 M 205.5 63.15 C 199.92 63.15 196.03 61.39 196.03 59.81 L 196.03 54.2 C 197.73 55.65 201.24 56.6 205.5 56.6 C 209.76 56.6 213.27 55.65 214.97 54.2 L 214.97 59.81 C 214.97 61.39 211.08 63.15 205.5 63.15 M 205.5 69.99 C 199.92 69.99 196.03 68.23 196.03 66.65 L 196.03 61.85 C 197.73 63.31 201.24 64.26 205.5 64.26 C 209.76 64.26 213.27 63.31 214.97 61.85 L 214.97 66.65 C 214.97 68.23 211.08 69.99 205.5 69.99 M 205.5 41.01 C 211.08 41.01 214.97 42.77 214.97 44.35 C 214.97 45.93 211.08 47.69 205.5 47.69 C 199.92 47.69 196.03 45.93 196.03 44.35 C 196.03 42.77 199.92 41.01 205.5 41.01 M 205.5 39.9 C 199.47 39.9 194.91 41.82 194.91 44.35 L 194.91 66.65 C 194.91 69.19 199.47 71.1 205.5 71.1 C 211.53 71.1 216.09 69.19 216.09 66.65 L 216.09 44.35 C 216.09 41.82 211.53 39.9 205.5 39.9"
                        fill="#ffffff"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(255, 255, 255), rgb(18, 18, 18))"
                    />
                </g>
            </g>
            <g class="block block-3">
                <g class="background-block">
                    <rect
                        x="320"
                        y="0"
                        width="90"
                        height="90"
                        rx="13.5"
                        ry="13.5"
                        fill="#5cafb5"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(92, 175, 181), rgb(45, 116, 122))"
                    />
                </g>
                <g class="title">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe flex-start;
                                        justify-content: unsafe center;
                                        width: 88px;
                                        height: 1px;
                                        padding-top: 7px;
                                        margin-left: 321px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 15px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            Webview
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="365"
                                y="22"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="15px"
                                text-anchor="middle"
                            >
                                Webview
                            </text>
                        </switch>
                    </g>
                </g>
                <g class="inner-block">
                    <rect
                        x="347.5"
                        y="36"
                        width="35"
                        height="40"
                        rx="5.25"
                        ry="5.25"
                        fill="#345f60"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                    />
                </g>
                <g class="inner-content">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe center;
                                        justify-content: unsafe center;
                                        width: 33px;
                                        height: 1px;
                                        padding-top: 56px;
                                        margin-left: 349px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 16px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            { ; }
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="365"
                                y="61"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="16px"
                                text-anchor="middle"
                            >
                                { ; }
                            </text>
                        </switch>
                    </g>
                </g>
            </g>
            <g class="block block-4">
                <g class="background-block">
                    <rect
                        x="480"
                        y="0"
                        width="90"
                        height="90"
                        rx="13.5"
                        ry="13.5"
                        fill="#5cafb5"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(92, 175, 181), rgb(45, 116, 122))"
                    />
                </g>
                <g class="title">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe flex-start;
                                        justify-content: unsafe center;
                                        width: 88px;
                                        height: 1px;
                                        padding-top: 7px;
                                        margin-left: 481px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 15px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            Backend
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="525"
                                y="22"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="15px"
                                text-anchor="middle"
                            >
                                Backend
                            </text>
                        </switch>
                    </g>
                </g>
                <g class="inner-block">
                    <rect
                        x="507.5"
                        y="36"
                        width="35"
                        height="40"
                        rx="5.25"
                        ry="5.25"
                        fill="#345f60"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                    />
                </g>
                <g class="inner-content">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe center;
                                        justify-content: unsafe center;
                                        width: 33px;
                                        height: 1px;
                                        padding-top: 56px;
                                        margin-left: 509px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 16px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            { ; }
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="525"
                                y="61"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="16px"
                                text-anchor="middle"
                            >
                                { ; }
                            </text>
                        </switch>
                    </g>
                </g>
            </g>
            <g class="block block-5">
                <g class="background-block">
                    <rect
                        x="640"
                        y="0"
                        width="90"
                        height="90"
                        rx="13.5"
                        ry="13.5"
                        fill="#5cafb5"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(92, 175, 181), rgb(45, 116, 122))"
                    />
                </g>
                <g class="title">
                    <g transform="translate(-0.5 -0.5)">
                        <switch>
                            <foreignObject
                                style="overflow: visible; text-align: left"
                                pointer-events="none"
                                width="100%"
                                height="100%"
                                requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"
                                ><div
                                    xmlns="http://www.w3.org/1999/xhtml"
                                    style="
                                        display: flex;
                                        align-items: unsafe flex-start;
                                        justify-content: unsafe center;
                                        width: 88px;
                                        height: 1px;
                                        padding-top: 7px;
                                        margin-left: 641px;
                                    "
                                >
                                    <div style="box-sizing: border-box; font-size: 0; text-align: center; color: #ffffff">
                                        <div
                                            style="
                                                display: inline-block;
                                                font-size: 15px;
                                                font-family: 'Helvetica';
                                                color: light-dark(#ffffff, #121212);
                                                line-height: 1.2;
                                                pointer-events: all;
                                                white-space: normal;
                                                word-wrap: normal;
                                            "
                                        >
                                            OS
                                        </div>
                                    </div>
                                </div></foreignObject
                            >
                            <text
                                x="685"
                                y="22"
                                fill="#FFFFFF"
                                font-family='"Helvetica"'
                                font-size="15px"
                                text-anchor="middle"
                            >
                                OS
                            </text>
                        </switch>
                    </g>
                </g>
                <g class="inner-block">
                    <rect
                        x="668"
                        y="37"
                        width="35"
                        height="40"
                        rx="5.25"
                        ry="5.25"
                        fill="#345f60"
                        stroke="none"
                        pointer-events="all"
                        style="fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                    />
                </g>
                <g class="inner-content">
                    <rect x="674" y="47" width="25" height="19" fill="none" stroke="none" pointer-events="all" />
                    <path
                        d="M 675.54 47 C 675.22 47 675.06 47.13 674.96 47.28 L 674 48.82 L 674 64.97 C 674 65.49 674.32 66 675.05 66 L 696.09 66 C 696.51 66 696.61 65.85 696.67 65.54 L 698.91 53.91 C 699 53.52 698.79 53.21 698.31 53.21 L 696.61 53.21 L 696.61 49.43 C 696.61 48.93 696.4 48.54 695.8 48.54 L 683.94 48.54 L 683.16 47.33 C 683.02 47.12 682.85 47 682.55 47 Z M 675.56 47.76 L 682.54 47.76 L 683.53 49.3 L 695.85 49.3 L 695.85 53.21 L 688.43 53.21 C 688.09 53.21 687.89 53.34 687.74 53.58 L 687 54.86 L 677.01 54.86 C 676.59 54.86 676.39 55.04 676.31 55.45 L 674.76 63.84 L 674.76 49.04 Z M 688.4 53.97 L 695.85 53.97 L 696.23 53.97 L 698.13 53.97 L 695.96 65.24 L 675.28 65.24 L 677.05 55.63 L 687.44 55.63 Z"
                        fill="#ffffff"
                        stroke="#ffffff"
                        stroke-width="0.5"
                        stroke-miterlimit="10"
                        pointer-events="all"
                        style="
                            fill: light-dark(#ffffff, var(--ge-dark-color, #121212));
                            stroke: light-dark(rgb(255, 255, 255), rgb(18, 18, 18));
                        "
                    />
                </g>
            </g>
            <g class="arrow arrow-1to2">
                <path
                    d="M 180 56 L 84.47 56"
                    fill="none"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="stroke"
                    style="stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                />
                <path
                    d="M 74.47 56 L 84.47 52.67 L 84.47 59.33 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
            </g>
            <g class="arrow arrow-4to5">
                <path
                    d="M 645.53 55 L 564.47 55"
                    fill="none"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="stroke"
                    style="stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                />
                <path
                    d="M 655.53 55 L 645.53 58.33 L 645.53 51.67 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
                <path
                    d="M 554.47 55 L 564.47 51.67 L 564.47 58.33 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
            </g>
            <g class="arrow arrow-3to4">
                <path
                    d="M 485.53 55 L 404.47 55"
                    fill="none"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="stroke"
                    style="stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                />
                <path
                    d="M 495.53 55 L 485.53 58.33 L 485.53 51.67 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
                <path
                    d="M 394.47 55 L 404.47 51.67 L 404.47 58.33 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
            </g>
            <g class="arrow arrow-2to3">
                <path
                    d="M 340 55.5 L 244.47 55.5"
                    fill="none"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="stroke"
                    style="stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171))"
                />
                <path
                    d="M 234.47 55.5 L 244.47 52.17 L 244.47 58.83 Z"
                    fill="#345f60"
                    stroke="#345f60"
                    stroke-width="4"
                    stroke-miterlimit="10"
                    pointer-events="all"
                    style="
                        fill: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                        stroke: light-dark(rgb(52, 95, 96), rgb(134, 171, 171));
                    "
                />
            </g>
        </g>
    </svg>
</template>
<style scoped>
svg {
    width: 100%;
    height: 100%;
    margin-top: 50px;
}
.block {
    filter: sepia(100%) hue-rotate(190deg) saturate(60%);
    opacity: 0.3;
}
.arrow {
    filter: sepia(100%) hue-rotate(190deg) saturate(60%);
    opacity: 0.1;
}
.block.highlight,
.arrow.highlight {
    filter: none;
    opacity: 1;
}
</style>
