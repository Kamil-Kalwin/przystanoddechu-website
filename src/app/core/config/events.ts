export interface EventsConfig {
    upcoming: UpcomingEvent[],
    regular: RegularEvent[],
    regular_about: RegularInfo
}

export interface UpcomingEvent {
    title: string,
    date: {
        text?: string,
        startDate?: string,
        endDate?: string,
        place?: string
    },
    price: string,
    about: {
        text: string,
        path: string
    },
    registration: {
        text: string,
        mail: string
    },
    disabled?: boolean
}

export interface RegularEvent {
    title: string,
    date: {
        day: number,
        start: string,
        end: string
    },
    about: string,
    path: string,
    disabled?: boolean
}

export interface RegularInfo {
    single_price: string,
    pass_price: string
}