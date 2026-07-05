import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller({ path: 'health', version: '1' })
export class HealthController {
  @Get()
  @ApiOkResponse({
    schema: {
      example: {
        status: 'ok',
        service: 'client-success-workflow-api',
        uptimeSeconds: 12,
      },
    },
  })
  getHealth() {
    return {
      status: 'ok',
      service: 'client-success-workflow-api',
      uptimeSeconds: Math.round(process.uptime()),
    };
  }
}
