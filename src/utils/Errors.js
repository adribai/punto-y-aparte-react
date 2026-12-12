class FailureDoingFetchError extends Error {
    constructor(response) {
        super("Failure doing fetch: " + response.statusText);

        this.name = "FailureDoingFetchError";
        this.status = response.status;
    }
}

export {
    FailureDoingFetchError
}