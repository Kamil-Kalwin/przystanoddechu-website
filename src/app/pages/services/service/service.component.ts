import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ServiceConfig } from "@core/config/services";
import { ConfigService } from "@features/services/config.service";
import { MarkdownParser, ParsedMarkdown } from "@features/services/markdown-parser.service";
import { SvgIconComponent } from "@features/svg-icon/svg-icon.component";
import { ArticelComponent } from "@features/article/article.component";

@Component({
    selector: 'page-service',
    templateUrl: 'service.component.html',
    styleUrl: 'service.component.scss',
    imports: [RouterLink, SvgIconComponent, ArticelComponent]
})
export class ServicePage {
    private configService = inject(ConfigService);
    private route = inject(ActivatedRoute);
    private markdownParser = inject(MarkdownParser);

    currentService = signal<ServiceConfig | undefined>(undefined);
    parsedMarkdown = signal<ParsedMarkdown | null>(null);

    constructor() {
        this.route.paramMap.subscribe(params => {
            const url = params.get('url');

            const travel = this.configService.services().map((service) => service.services).flat().find(s => s.url === url);

            this.currentService.set(travel);
        });

        this.configService.getMDFile(this.currentService()?.content || "").subscribe((res) => {
            this.parsedMarkdown.set(this.markdownParser.parse(res));
        });
    }

}