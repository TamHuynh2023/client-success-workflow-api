import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { ClientRequestsService } from '../../application/client-requests.service';
import { ChangeClientRequestStatusDto } from './dto/change-client-request-status.dto';
import { ClientRequestResponse } from './dto/client-request.response';
import { CreateClientRequestDto } from './dto/create-client-request.dto';
import { ListClientRequestsDto } from './dto/list-client-requests.dto';
import { QualifyClientRequestDto } from './dto/qualify-client-request.dto';
import { ClientRequestPresenter } from './presenters/client-request.presenter';

@ApiTags('client-requests')
@Controller({ path: 'client-requests', version: '1' })
export class ClientRequestsController {
  constructor(private readonly clientRequestsService: ClientRequestsService) {}

  @Post()
  @ApiOperation({ summary: 'Capture a new client request' })
  @ApiCreatedResponse({ type: ClientRequestResponse })
  async create(@Body() body: CreateClientRequestDto): Promise<ClientRequestResponse> {
    const request = await this.clientRequestsService.create(body);
    return ClientRequestPresenter.toHttp(request);
  }

  @Get()
  @ApiOperation({ summary: 'List client requests with optional filters' })
  @ApiOkResponse({ type: [ClientRequestResponse] })
  async list(@Query() query: ListClientRequestsDto): Promise<ClientRequestResponse[]> {
    const requests = await this.clientRequestsService.list(query);
    return requests.map((request) => ClientRequestPresenter.toHttp(request));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a client request by id' })
  @ApiOkResponse({ type: ClientRequestResponse })
  async getById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ClientRequestResponse> {
    const request = await this.clientRequestsService.getById(id);
    return ClientRequestPresenter.toHttp(request);
  }

  @Patch(':id/qualify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Qualify a request after discovery' })
  @ApiOkResponse({ type: ClientRequestResponse })
  @ApiUnprocessableEntityResponse({ description: 'Business workflow rule failed' })
  async qualify(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: QualifyClientRequestDto,
  ): Promise<ClientRequestResponse> {
    const request = await this.clientRequestsService.qualify(id, body);
    return ClientRequestPresenter.toHttp(request);
  }

  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Move a request through the delivery workflow' })
  @ApiOkResponse({ type: ClientRequestResponse })
  @ApiUnprocessableEntityResponse({ description: 'Invalid status transition' })
  async changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: ChangeClientRequestStatusDto,
  ): Promise<ClientRequestResponse> {
    const request = await this.clientRequestsService.changeStatus(id, body);
    return ClientRequestPresenter.toHttp(request);
  }
}
