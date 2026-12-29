import { Component, computed, inject } from '@angular/core';
import { ConfigService } from '@features/services/config.service';
import { SvgIconComponent } from '@features/svg-icon/svg-icon.component';
import { ServiceButtonComponent } from '@features/components/service-button/service-button.component';

@Component({
    selector: 'page-events',
    templateUrl: './events.component.html',
    styleUrl: './events.component.scss',
    imports: [SvgIconComponent, ServiceButtonComponent],
})
export class EventsPage {
    private readonly configService = inject(ConfigService);
    readonly EventsInfo = this.configService.events;

    readonly upcomingEvents = computed(() => {
        return this.configService.events()?.upcoming.filter((event) => !event.disabled)
    })

    readonly regularEvents = computed(() => {
        return this.configService.events()?.regular.filter((event) => !event.disabled)
    })

    getNameOfDay(n: number): string {
        return ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"].at(n-1) || "";
    }

    getUpcomingDate(start: string, end: string) {
        const parseDate = (value: string): Date => {
            const parts = value.trim().split(' ');

            const date = parts.length > 1 ? parts[1] : parts[0];
            const time = parts.length > 1 ? parts[0] : null;

            const [day, month, year] = date.split('.').map(Number);

            const [hours, minutes] = time
                ? time.split('.').map(Number)
                : [0, 0];

            return new Date(year, month - 1, day, hours, minutes);
        };

        const startDate = parseDate(start);
        const endDate = parseDate(end);

        const hasStartTime = start.trim().includes(' ');
        const hasEndTime = end.trim().includes(' ');

        const isSameDay =
            startDate.getFullYear() === endDate.getFullYear() &&
            startDate.getMonth() === endDate.getMonth() &&
            startDate.getDate() === endDate.getDate();

        const formatDate = (date: Date) =>
            new Intl.DateTimeFormat('pl-PL', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            }).format(date);

        const formatWeekday = (date: Date) =>
            new Intl.DateTimeFormat('pl-PL', {
                weekday: 'long',
            }).format(date);

        const formatTime = (date: Date) =>
            new Intl.DateTimeFormat('pl-PL', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            }).format(date);

        const dateWithWeekday = (date: Date) =>
            `${formatDate(date)} (${formatWeekday(date)})`;

        if (isSameDay) {
            const timeRange = [
                hasStartTime ? formatTime(startDate) : null,
                hasEndTime ? formatTime(endDate) : null,
            ].filter(Boolean);

            return `${dateWithWeekday(startDate)}${timeRange.length ? `, godz. ${timeRange.join('-')}` : ''}`;
        }

        return [
            `${dateWithWeekday(startDate)}${hasStartTime ? `, godz. ${formatTime(startDate)}` : ''}`,
            `${dateWithWeekday(endDate)}${hasEndTime ? `, godz. ${formatTime(endDate)}` : ''}`,
        ].join(' - ');
    };
}
