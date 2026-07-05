export class ResourceNotFoundError extends Error {
  public readonly code = 'RESOURCE_NOT_FOUND';

  constructor(resourceName: string, id: string) {
    super(`${resourceName} with id "${id}" was not found.`);
    this.name = 'ResourceNotFoundError';
    Object.setPrototypeOf(this, ResourceNotFoundError.prototype);
  }
}
