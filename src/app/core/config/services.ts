
// export enum ServiceTypeEnum {
//     MINDFULNESS = "MINDFULNESS", 
//     BREATH = "BREATH", 
//     CREATIVITY = "CREATIVITY", 
//     BODY = "BODY", WOMENS = "WOMENS"
// }

export interface ServiceTypeConfig {
    title: string,
    description: string,
    image: string,
    services: ServiceConfig[]
}

export interface ServiceConfig {
    title: string,
    image?: string;
    url: string;
    content?: string;

    button?: ServiceButton;
}

export interface Content {
    text: string;
    bold?: boolean;
    italic?: boolean;
    link?: string;
    list?: boolean;
    title?: boolean;
    inline?: boolean;
}

export interface ServiceButton {
    text: string;
    mail?: string;
    path?: string; 
}