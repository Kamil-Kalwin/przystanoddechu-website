import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ServiceConfig } from "@core/config/services";
import { ArticelComponent } from "@features/article/article.component";
import { ServiceButtonComponent } from "@features/components/service-button/service-button.component";
import { ConfigService } from "@features/services/config.service";
import { MarkdownParser, ParsedMarkdown } from "@features/services/markdown-parser.service";

@Component({
    selector: 'page-service',
    templateUrl: 'service.component.html',
    styleUrl: 'service.component.scss',
    imports: [ArticelComponent, ServiceButtonComponent]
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