
export const highlightMessages = (svgBodyElement: SVGSVGElement, highlightedMessages: number[]) => {
    const messageGroups = svgBodyElement.querySelectorAll<SVGGElement>('.message')!;
    messageGroups.forEach((group) => group.classList.add('shadow'));
    highlightedMessages.forEach((number) => {
        svgBodyElement?.querySelector(`.message-${number}`)?.classList.remove('shadow');
    });
};

export const highlightParticipants = (
    svgBodyElement: SVGSVGElement,
    svgHeaderElement: SVGSVGElement,
    highlightedParticipants: number[]
) => {
    const bodyParticipantGroups = svgBodyElement.querySelectorAll<SVGGElement>('.participant')!;
    bodyParticipantGroups.forEach((group) => group.classList.add('shadow'));
    const headerParticipantGroups = svgHeaderElement.querySelectorAll<SVGGElement>('.participant')!;
    headerParticipantGroups.forEach((group) => group.classList.add('shadow'));

    highlightedParticipants.forEach((number) => {
        svgBodyElement?.querySelectorAll(`.participant-${number}`)?.forEach(el => el.classList.remove('shadow'));
        svgHeaderElement?.querySelectorAll(`.participant-${number}`)?.forEach(el => el.classList.remove('shadow'));
    });
};

export const highlightActivations = (svgBodyElement: SVGSVGElement, highlightedActivations: number[]) => {
    const activationGroups = svgBodyElement.querySelectorAll<SVGGElement>('.activation')!;
    activationGroups.forEach((group) => group.classList.add('shadow'));
    highlightedActivations.forEach((number) => {
        svgBodyElement?.querySelector(`.from-${number}`)?.classList.remove('shadow');
    });
};
