import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { LightgalleryModule } from 'lightgallery/angular';

@Component({
  selector: 'app-email-reply',
  imports: [RouterLink,LightgalleryModule],
  templateUrl: './email-reply.component.html',
  styleUrl: './email-reply.component.scss'
})
export class EmailReplyComponent {
routes=routes
}
