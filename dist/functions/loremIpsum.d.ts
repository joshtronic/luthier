type Wrapper = string | readonly string[];
declare class LoremIpsum {
    private first;
    private vocabulary;
    word(wrapper?: Wrapper): string;
    words(count?: number, wrapper?: Wrapper): string;
    wordsArray(count?: number, wrapper?: Wrapper): string[];
    sentence(wrapper?: Wrapper): string;
    sentences(count?: number, wrapper?: Wrapper): string;
    sentencesArray(count?: number, wrapper?: Wrapper): string[];
    paragraph(wrapper?: Wrapper): string;
    paragraphs(count?: number, wrapper?: Wrapper): string;
    paragraphsArray(count?: number, wrapper?: Wrapper): string[];
    private getWords;
    private normalizeCount;
    private shuffle;
    private gauss;
    private punctuate;
    private output;
}
export { LoremIpsum };
