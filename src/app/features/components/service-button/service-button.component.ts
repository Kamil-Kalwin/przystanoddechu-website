import { Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { SvgIconComponent } from "@features/svg-icon/svg-icon.component";

@Component({
    selector: 'service-button',
    templateUrl: 'service-button.component.html',
    styleUrl: 'service-button.component.scss',
    imports: [SvgIconComponent, RouterLink]
})
export class ServiceButtonComponent {
    readonly text = input<string>();
    readonly mail = input<string>();
    readonly path = input<string>();
    readonly color = input<number>(0);
    readonly colorReverse = input<boolean>(false);

    readonly buttonColorClass = computed(() => {
        switch (this.color()) {
            case 0:
                return "blue";
            case 1:
                return "orange";
            case 2:
                return "green";
            default:
                return "blue";
        }
    })
}