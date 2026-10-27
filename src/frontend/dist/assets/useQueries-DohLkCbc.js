var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { C as ProtocolError, D as TimeoutWaitingForResponseErrorCode, E as utf8ToBytes, G as ExternalError, H as MissingRootKeyErrorCode, I as Certificate, J as lookupResultToBuffer, K as RequestStatusResponseStatus, N as UnknownError, O as RequestStatusDoneNoReplyErrorCode, Q as RejectError, V as CertifiedRejectErrorCode, W as UNREACHABLE_ERROR, Y as InputError, Z as InvalidReadStateRequestErrorCode, $ as ReadRequestType, t as Principal, a0 as IDL, a1 as MissingCanisterIdErrorCode, a2 as HttpAgent, a3 as encode, a4 as QueryResponseStatus, a5 as UncertifiedRejectErrorCode, a6 as isV3ResponseBody, a7 as isV2ResponseBody, a8 as UncertifiedRejectUpdateErrorCode, a9 as UnexpectedErrorCode, aa as decode, ab as Subscribable, ac as pendingThenable, ad as resolveEnabled, ae as shallowEqualObjects, af as resolveStaleTime, ag as noop, ah as environmentManager, ai as isValidTimeout, aj as timeUntilStale, ak as timeoutManager, al as focusManager, am as fetchState, an as replaceData, ao as notifyManager, ap as hashKey, aq as getDefaultState, r as reactExports, ar as shouldThrowError, s as useQueryClient, as as useInternetIdentity, at as createActorWithConfig, j as jsxRuntimeExports, au as React, av as composeRefs, z as reactDomExports, f as useComposedRefs, e as cn, aw as Record, ax as Variant, ay as Opt, az as Vec, aA as Service, aB as Func, aC as Nat, aD as Principal$1, aE as Text, aF as Float64, aG as Int, aH as Null, aI as Bool } from "./index-CoX6Df7O.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      const isAuthenticated = !!identity;
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
  return function handleEvent(event) {
    originalEventHandler == null ? void 0 : originalEventHandler(event);
    if (checkForDefaultPrevented === false || !event.defaultPrevented) {
      return ourEventHandler == null ? void 0 : ourEventHandler(event);
    }
  };
}
function createContext2(rootComponentName, defaultContext) {
  const Context = reactExports.createContext(defaultContext);
  const Provider = (props) => {
    const { children, ...context } = props;
    const value = reactExports.useMemo(() => context, Object.values(context));
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
  };
  Provider.displayName = rootComponentName + "Provider";
  function useContext2(consumerName) {
    const context = reactExports.useContext(Context);
    if (context) return context;
    if (defaultContext !== void 0) return defaultContext;
    throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
  }
  return [Provider, useContext2];
}
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a2;
      const { scope, children, ...context } = props;
      const Context = ((_a2 = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a2[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a2;
      const Context = ((_a2 = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a2[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
var useLayoutEffect2 = (globalThis == null ? void 0 : globalThis.document) ? reactExports.useLayoutEffect : () => {
};
var useReactId = React[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId());
  useLayoutEffect2(() => {
    setId((reactId) => reactId ?? String(count++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
var useInsertionEffect = React[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({
  prop,
  defaultProp,
  onChange = () => {
  },
  caller
}) {
  const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
    defaultProp,
    onChange
  });
  const isControlled = prop !== void 0;
  const value = isControlled ? prop : uncontrolledProp;
  {
    const isControlledRef = reactExports.useRef(prop !== void 0);
    reactExports.useEffect(() => {
      const wasControlled = isControlledRef.current;
      if (wasControlled !== isControlled) {
        const from = wasControlled ? "controlled" : "uncontrolled";
        const to = isControlled ? "controlled" : "uncontrolled";
        console.warn(
          `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        );
      }
      isControlledRef.current = isControlled;
    }, [isControlled, caller]);
  }
  const setValue = reactExports.useCallback(
    (nextValue) => {
      var _a2;
      if (isControlled) {
        const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
        if (value2 !== prop) {
          (_a2 = onChangeRef.current) == null ? void 0 : _a2.call(onChangeRef, value2);
        }
      } else {
        setUncontrolledProp(nextValue);
      }
    },
    [isControlled, prop, setUncontrolledProp, onChangeRef]
  );
  return [value, setValue];
}
function useUncontrolledState({
  defaultProp,
  onChange
}) {
  const [value, setValue] = reactExports.useState(defaultProp);
  const prevValueRef = reactExports.useRef(value);
  const onChangeRef = reactExports.useRef(onChange);
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  reactExports.useEffect(() => {
    var _a2;
    if (prevValueRef.current !== value) {
      (_a2 = onChangeRef.current) == null ? void 0 : _a2.call(onChangeRef, value);
      prevValueRef.current = value;
    }
  }, [value, prevValueRef]);
  return [value, setValue, onChangeRef];
}
function isFunction(value) {
  return typeof value === "function";
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef$1(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef$1(element) {
  var _a2, _b2;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b2 = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b2.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = /* @__PURE__ */ createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
function dispatchDiscreteCustomEvent(target, event) {
  if (target) reactDomExports.flushSync(() => target.dispatchEvent(event));
}
function useCallbackRef(callback) {
  const callbackRef = reactExports.useRef(callback);
  reactExports.useEffect(() => {
    callbackRef.current = callback;
  });
  return reactExports.useMemo(() => (...args) => {
    var _a2;
    return (_a2 = callbackRef.current) == null ? void 0 : _a2.call(callbackRef, ...args);
  }, []);
}
function useStateMachine(initialState, machine) {
  return reactExports.useReducer((state, event) => {
    const nextState = machine[state][event];
    return nextState ?? state;
  }, initialState);
}
var Presence = (props) => {
  const { present, children } = props;
  const presence = usePresence(present);
  const child = typeof children === "function" ? children({ present: presence.isPresent }) : reactExports.Children.only(children);
  const ref = useComposedRefs(presence.ref, getElementRef(child));
  const forceMount = typeof children === "function";
  return forceMount || presence.isPresent ? reactExports.cloneElement(child, { ref }) : null;
};
Presence.displayName = "Presence";
function usePresence(present) {
  const [node, setNode] = reactExports.useState();
  const stylesRef = reactExports.useRef(null);
  const prevPresentRef = reactExports.useRef(present);
  const prevAnimationNameRef = reactExports.useRef("none");
  const initialState = present ? "mounted" : "unmounted";
  const [state, send] = useStateMachine(initialState, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  reactExports.useEffect(() => {
    const currentAnimationName = getAnimationName(stylesRef.current);
    prevAnimationNameRef.current = state === "mounted" ? currentAnimationName : "none";
  }, [state]);
  useLayoutEffect2(() => {
    const styles = stylesRef.current;
    const wasPresent = prevPresentRef.current;
    const hasPresentChanged = wasPresent !== present;
    if (hasPresentChanged) {
      const prevAnimationName = prevAnimationNameRef.current;
      const currentAnimationName = getAnimationName(styles);
      if (present) {
        send("MOUNT");
      } else if (currentAnimationName === "none" || (styles == null ? void 0 : styles.display) === "none") {
        send("UNMOUNT");
      } else {
        const isAnimating = prevAnimationName !== currentAnimationName;
        if (wasPresent && isAnimating) {
          send("ANIMATION_OUT");
        } else {
          send("UNMOUNT");
        }
      }
      prevPresentRef.current = present;
    }
  }, [present, send]);
  useLayoutEffect2(() => {
    if (node) {
      let timeoutId;
      const ownerWindow = node.ownerDocument.defaultView ?? window;
      const handleAnimationEnd = (event) => {
        const currentAnimationName = getAnimationName(stylesRef.current);
        const isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName));
        if (event.target === node && isCurrentAnimation) {
          send("ANIMATION_END");
          if (!prevPresentRef.current) {
            const currentFillMode = node.style.animationFillMode;
            node.style.animationFillMode = "forwards";
            timeoutId = ownerWindow.setTimeout(() => {
              if (node.style.animationFillMode === "forwards") {
                node.style.animationFillMode = currentFillMode;
              }
            });
          }
        }
      };
      const handleAnimationStart = (event) => {
        if (event.target === node) {
          prevAnimationNameRef.current = getAnimationName(stylesRef.current);
        }
      };
      node.addEventListener("animationstart", handleAnimationStart);
      node.addEventListener("animationcancel", handleAnimationEnd);
      node.addEventListener("animationend", handleAnimationEnd);
      return () => {
        ownerWindow.clearTimeout(timeoutId);
        node.removeEventListener("animationstart", handleAnimationStart);
        node.removeEventListener("animationcancel", handleAnimationEnd);
        node.removeEventListener("animationend", handleAnimationEnd);
      };
    } else {
      send("ANIMATION_END");
    }
  }, [node, send]);
  return {
    isPresent: ["mounted", "unmountSuspended"].includes(state),
    ref: reactExports.useCallback((node2) => {
      stylesRef.current = node2 ? getComputedStyle(node2) : null;
      setNode(node2);
    }, [])
  };
}
function getAnimationName(styles) {
  return (styles == null ? void 0 : styles.animationName) || "none";
}
function getElementRef(element) {
  var _a2, _b2;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b2 = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b2.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const UserId = Principal$1;
const AidPointId = Nat;
const Timestamp = Int;
const AidPointPublic = Record({
  "id": AidPointId,
  "lat": Float64,
  "lng": Float64,
  "status": Variant({
    "exhausted": Null,
    "available": Null,
    "limited": Null
  }),
  "contactInfo": Text,
  "createdBy": UserId,
  "aidType": Variant({
    "food": Null,
    "shelter": Null,
    "water": Null
  }),
  "timestamp": Timestamp,
  "quantity": Text
});
const AlertType = Variant({
  "food": Null,
  "info": Null,
  "threat": Null,
  "shelter": Null,
  "water": Null,
  "medical": Null
});
const AlertSeverity = Variant({
  "low": Null,
  "high": Null,
  "critical": Null,
  "medium": Null
});
const AlertId = Nat;
const AlertStatus = Variant({
  "resolved": Null,
  "active": Null
});
const AlertPublic = Record({
  "id": AlertId,
  "status": AlertStatus,
  "alertType": AlertType,
  "title": Text,
  "source": Text,
  "createdBy": UserId,
  "description": Text,
  "timestamp": Timestamp,
  "severity": AlertSeverity,
  "location": Text
});
const ChannelType$1 = Variant({
  "public": Null,
  "restricted": Null
});
const ChannelId = Nat;
const Channel = Record({
  "id": ChannelId,
  "channelType": ChannelType$1,
  "name": Text,
  "createdAt": Timestamp,
  "createdBy": UserId,
  "description": Text
});
const InfoPostId = Nat;
const InfoPostStatus$1 = Variant({
  "verified": Null,
  "disputed": Null,
  "pending": Null
});
const InfoPostPublic = Record({
  "id": InfoPostId,
  "upvotes": Nat,
  "status": InfoPostStatus$1,
  "aiTrustScore": Nat,
  "title": Text,
  "content": Text,
  "source": Text,
  "timestamp": Timestamp,
  "downvotes": Nat,
  "authorPrincipal": UserId
});
const ResourceType$1 = Variant({
  "food": Null,
  "shelter": Null,
  "water": Null
});
const OfferType$1 = Variant({
  "offer": Null,
  "request": Null
});
const ResourceId = Nat;
const ResourceStatus$1 = Variant({
  "fulfilled": Null,
  "open": Null,
  "inProgress": Null
});
const ResourcePublic = Record({
  "id": ResourceId,
  "status": ResourceStatus$1,
  "offerType": OfferType$1,
  "description": Text,
  "posterReputation": Nat,
  "resourceType": ResourceType$1,
  "timestamp": Timestamp,
  "quantity": Text,
  "posterPrincipal": UserId,
  "location": Text
});
const FlagSeverity = Variant({
  "low": Null,
  "high": Null,
  "medium": Null
});
const AnomalyPattern$1 = Variant({
  "coordinatedAttack": Null,
  "simultaneousActivation": Null,
  "massSubmission": Null,
  "identicalContent": Null
});
const AnomalySeverity$1 = Variant({
  "low": Null,
  "high": Null,
  "critical": Null,
  "medium": Null
});
const AnomalyReportPublic = Record({
  "id": Nat,
  "status": Variant({
    "resolved": Null,
    "investigating": Null,
    "open": Null
  }),
  "affectedPrincipals": Vec(UserId),
  "patternType": AnomalyPattern$1,
  "detectedAt": Timestamp,
  "resolution": Opt(Text),
  "details": Text,
  "severity": AnomalySeverity$1
});
const DirectMessageId = Nat;
const DirectMessagePublic = Record({
  "id": DirectMessageId,
  "content": Text,
  "recipient": UserId,
  "isRead": Bool,
  "sender": UserId,
  "timestamp": Timestamp
});
const ReputationTier = Variant({
  "verified": Null,
  "bronze": Null,
  "gold": Null,
  "silver": Null
});
const EndorsementPublic = Record({
  "id": Nat,
  "endorserTier": ReputationTier,
  "timestamp": Timestamp,
  "endorseeId": UserId,
  "endorserId": UserId
});
const FlagStatus = Variant({
  "pending": Null,
  "overturned": Null,
  "confirmed": Null
});
const UserFlagPublic = Record({
  "id": Nat,
  "status": FlagStatus,
  "reporterId": UserId,
  "timestamp": Timestamp,
  "severity": FlagSeverity,
  "targetId": UserId,
  "reason": Text
});
const MessageId = Nat;
const MessagePublic = Record({
  "id": MessageId,
  "isModerated": Bool,
  "content": Text,
  "channelId": ChannelId,
  "timestamp": Timestamp,
  "senderId": UserId
});
const UserProfilePublic = Record({
  "principal": UserId,
  "reputationScore": Int,
  "username": Text,
  "createdAt": Timestamp,
  "tier": ReputationTier,
  "contributionCount": Nat
});
const ReputationEntry = Record({
  "id": Nat,
  "timestamp": Timestamp,
  "actorPrincipal": Opt(UserId),
  "amount": Int,
  "reason": Text
});
const ResponseId = Nat;
const ResponseType = Variant({
  "requesting": Null,
  "canHelp": Null,
  "offering": Null,
  "interested": Null
});
const ResourceResponsePublic = Record({
  "id": ResponseId,
  "resourceId": ResourceId,
  "isRead": Bool,
  "message": Text,
  "timestamp": Timestamp,
  "responseType": ResponseType,
  "responderId": UserId
});
const ThreadSummary = Record({
  "lastMessage": Text,
  "otherUser": UserId,
  "unreadCount": Nat,
  "lastTimestamp": Timestamp
});
const VerifiedApplicationPublic = Record({
  "id": Nat,
  "status": Variant({
    "pending": Null,
    "approved": Null,
    "rejected": Null
  }),
  "appliedAt": Timestamp,
  "applicantId": UserId,
  "rejectionReason": Opt(Text),
  "reviewedAt": Opt(Timestamp),
  "endorsementsCount": Nat
});
const PublicUserProfile = Record({
  "principal": UserId,
  "reputationScore": Int,
  "username": Text,
  "flagsReceived": Nat,
  "tier": ReputationTier,
  "contributionCount": Nat,
  "isVerified": Bool,
  "isNewAccount": Bool,
  "accountAgeInDays": Nat
});
Service({
  "analyzeActivityPatterns": Func([], [Text], []),
  "approveVerified": Func([UserId], [Text], []),
  "createAidPoint": Func(
    [
      Variant({
        "food": Null,
        "shelter": Null,
        "water": Null
      }),
      Text,
      Float64,
      Float64,
      Text
    ],
    [AidPointPublic],
    []
  ),
  "createAlert": Func(
    [Text, Text, AlertType, AlertSeverity, Text, Text],
    [AlertPublic],
    []
  ),
  "createChannel": Func([Text, Text, ChannelType$1], [Channel], []),
  "createInfoPost": Func(
    [Text, Text, Text],
    [InfoPostPublic],
    []
  ),
  "createResource": Func(
    [ResourceType$1, Text, Text, Text, OfferType$1],
    [ResourcePublic],
    []
  ),
  "endorseUser": Func([UserId, Text], [Text], []),
  "flagUser": Func([UserId, Text, FlagSeverity], [Nat], []),
  "getAlert": Func([AlertId], [Opt(AlertPublic)], ["query"]),
  "getAnomalyReports": Func([], [Vec(AnomalyReportPublic)], ["query"]),
  "getDirectThreadMessages": Func(
    [UserId],
    [Vec(DirectMessagePublic)],
    ["query"]
  ),
  "getEndorsementRequests": Func(
    [],
    [Vec(EndorsementPublic)],
    ["query"]
  ),
  "getFlagsAgainst": Func([UserId], [Vec(UserFlagPublic)], ["query"]),
  "getMessages": Func(
    [ChannelId, Nat, Nat],
    [Vec(MessagePublic)],
    ["query"]
  ),
  "getMyEndorsements": Func([], [Vec(EndorsementPublic)], ["query"]),
  "getMyEndorsementsGiven": Func(
    [],
    [Vec(EndorsementPublic)],
    ["query"]
  ),
  "getMyFlags": Func([], [Vec(UserFlagPublic)], ["query"]),
  "getMyFlagsGiven": Func([], [Vec(UserFlagPublic)], ["query"]),
  "getMyProfile": Func([], [Opt(UserProfilePublic)], ["query"]),
  "getMyReputationLog": Func([], [Vec(ReputationEntry)], ["query"]),
  "getMyResourceNotifications": Func(
    [],
    [Vec(ResourceResponsePublic)],
    ["query"]
  ),
  "getMyThreads": Func([], [Vec(ThreadSummary)], ["query"]),
  "getPendingVerifiedApplications": Func(
    [],
    [Vec(VerifiedApplicationPublic)],
    ["query"]
  ),
  "getPublicProfile": Func(
    [UserId],
    [Opt(PublicUserProfile)],
    ["query"]
  ),
  "getUnreadDirectMessageCount": Func([], [Nat], ["query"]),
  "getUnreadNotificationCount": Func([], [Nat], ["query"]),
  "getUserProfile": Func(
    [UserId],
    [Opt(UserProfilePublic)],
    ["query"]
  ),
  "isNewAccount": Func([], [Bool], ["query"]),
  "listAidPoints": Func([], [Vec(AidPointPublic)], ["query"]),
  "listAlerts": Func([], [Vec(AlertPublic)], ["query"]),
  "listChannels": Func([], [Vec(Channel)], ["query"]),
  "listInfoPosts": Func([], [Vec(InfoPostPublic)], ["query"]),
  "listResourceResponses": Func(
    [ResourceId],
    [Vec(ResourceResponsePublic)],
    ["query"]
  ),
  "listResources": Func(
    [Opt(ResourceType$1), Opt(OfferType$1)],
    [Vec(ResourcePublic)],
    ["query"]
  ),
  "markDirectMessageRead": Func([DirectMessageId], [], []),
  "markNotificationRead": Func([ResponseId], [], []),
  "moderateMessage": Func([MessageId], [], []),
  "registerOrUpdateProfile": Func([Text], [UserProfilePublic], []),
  "rejectVerified": Func([UserId, Text], [Text], []),
  "requestVerified": Func([], [Text], []),
  "resolveAlert": Func([AlertId], [], []),
  "resolveAnomalyReport": Func([Nat, Text], [Text], []),
  "resolveFlag": Func([Nat, Bool], [], []),
  "respondToResource": Func(
    [ResourceId, ResponseType, Text],
    [ResourceResponsePublic],
    []
  ),
  "sendDirectMessage": Func([UserId, Text], [DirectMessagePublic], []),
  "sendMessage": Func([ChannelId, Text], [MessagePublic], []),
  "updateAidPointStatus": Func(
    [
      AidPointId,
      Variant({
        "exhausted": Null,
        "available": Null,
        "limited": Null
      })
    ],
    [],
    []
  ),
  "updateInfoPostStatus": Func([InfoPostId, InfoPostStatus$1], [], []),
  "updateResourceStatus": Func([ResourceId, ResourceStatus$1], [], []),
  "voteInfoPost": Func([InfoPostId, Bool], [], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const UserId2 = IDL2.Principal;
  const AidPointId2 = IDL2.Nat;
  const Timestamp2 = IDL2.Int;
  const AidPointPublic2 = IDL2.Record({
    "id": AidPointId2,
    "lat": IDL2.Float64,
    "lng": IDL2.Float64,
    "status": IDL2.Variant({
      "exhausted": IDL2.Null,
      "available": IDL2.Null,
      "limited": IDL2.Null
    }),
    "contactInfo": IDL2.Text,
    "createdBy": UserId2,
    "aidType": IDL2.Variant({
      "food": IDL2.Null,
      "shelter": IDL2.Null,
      "water": IDL2.Null
    }),
    "timestamp": Timestamp2,
    "quantity": IDL2.Text
  });
  const AlertType2 = IDL2.Variant({
    "food": IDL2.Null,
    "info": IDL2.Null,
    "threat": IDL2.Null,
    "shelter": IDL2.Null,
    "water": IDL2.Null,
    "medical": IDL2.Null
  });
  const AlertSeverity2 = IDL2.Variant({
    "low": IDL2.Null,
    "high": IDL2.Null,
    "critical": IDL2.Null,
    "medium": IDL2.Null
  });
  const AlertId2 = IDL2.Nat;
  const AlertStatus2 = IDL2.Variant({
    "resolved": IDL2.Null,
    "active": IDL2.Null
  });
  const AlertPublic2 = IDL2.Record({
    "id": AlertId2,
    "status": AlertStatus2,
    "alertType": AlertType2,
    "title": IDL2.Text,
    "source": IDL2.Text,
    "createdBy": UserId2,
    "description": IDL2.Text,
    "timestamp": Timestamp2,
    "severity": AlertSeverity2,
    "location": IDL2.Text
  });
  const ChannelType2 = IDL2.Variant({
    "public": IDL2.Null,
    "restricted": IDL2.Null
  });
  const ChannelId2 = IDL2.Nat;
  const Channel2 = IDL2.Record({
    "id": ChannelId2,
    "channelType": ChannelType2,
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "createdBy": UserId2,
    "description": IDL2.Text
  });
  const InfoPostId2 = IDL2.Nat;
  const InfoPostStatus2 = IDL2.Variant({
    "verified": IDL2.Null,
    "disputed": IDL2.Null,
    "pending": IDL2.Null
  });
  const InfoPostPublic2 = IDL2.Record({
    "id": InfoPostId2,
    "upvotes": IDL2.Nat,
    "status": InfoPostStatus2,
    "aiTrustScore": IDL2.Nat,
    "title": IDL2.Text,
    "content": IDL2.Text,
    "source": IDL2.Text,
    "timestamp": Timestamp2,
    "downvotes": IDL2.Nat,
    "authorPrincipal": UserId2
  });
  const ResourceType2 = IDL2.Variant({
    "food": IDL2.Null,
    "shelter": IDL2.Null,
    "water": IDL2.Null
  });
  const OfferType2 = IDL2.Variant({ "offer": IDL2.Null, "request": IDL2.Null });
  const ResourceId2 = IDL2.Nat;
  const ResourceStatus2 = IDL2.Variant({
    "fulfilled": IDL2.Null,
    "open": IDL2.Null,
    "inProgress": IDL2.Null
  });
  const ResourcePublic2 = IDL2.Record({
    "id": ResourceId2,
    "status": ResourceStatus2,
    "offerType": OfferType2,
    "description": IDL2.Text,
    "posterReputation": IDL2.Nat,
    "resourceType": ResourceType2,
    "timestamp": Timestamp2,
    "quantity": IDL2.Text,
    "posterPrincipal": UserId2,
    "location": IDL2.Text
  });
  const FlagSeverity2 = IDL2.Variant({
    "low": IDL2.Null,
    "high": IDL2.Null,
    "medium": IDL2.Null
  });
  const AnomalyPattern2 = IDL2.Variant({
    "coordinatedAttack": IDL2.Null,
    "simultaneousActivation": IDL2.Null,
    "massSubmission": IDL2.Null,
    "identicalContent": IDL2.Null
  });
  const AnomalySeverity2 = IDL2.Variant({
    "low": IDL2.Null,
    "high": IDL2.Null,
    "critical": IDL2.Null,
    "medium": IDL2.Null
  });
  const AnomalyReportPublic2 = IDL2.Record({
    "id": IDL2.Nat,
    "status": IDL2.Variant({
      "resolved": IDL2.Null,
      "investigating": IDL2.Null,
      "open": IDL2.Null
    }),
    "affectedPrincipals": IDL2.Vec(UserId2),
    "patternType": AnomalyPattern2,
    "detectedAt": Timestamp2,
    "resolution": IDL2.Opt(IDL2.Text),
    "details": IDL2.Text,
    "severity": AnomalySeverity2
  });
  const DirectMessageId2 = IDL2.Nat;
  const DirectMessagePublic2 = IDL2.Record({
    "id": DirectMessageId2,
    "content": IDL2.Text,
    "recipient": UserId2,
    "isRead": IDL2.Bool,
    "sender": UserId2,
    "timestamp": Timestamp2
  });
  const ReputationTier2 = IDL2.Variant({
    "verified": IDL2.Null,
    "bronze": IDL2.Null,
    "gold": IDL2.Null,
    "silver": IDL2.Null
  });
  const EndorsementPublic2 = IDL2.Record({
    "id": IDL2.Nat,
    "endorserTier": ReputationTier2,
    "timestamp": Timestamp2,
    "endorseeId": UserId2,
    "endorserId": UserId2
  });
  const FlagStatus2 = IDL2.Variant({
    "pending": IDL2.Null,
    "overturned": IDL2.Null,
    "confirmed": IDL2.Null
  });
  const UserFlagPublic2 = IDL2.Record({
    "id": IDL2.Nat,
    "status": FlagStatus2,
    "reporterId": UserId2,
    "timestamp": Timestamp2,
    "severity": FlagSeverity2,
    "targetId": UserId2,
    "reason": IDL2.Text
  });
  const MessageId2 = IDL2.Nat;
  const MessagePublic2 = IDL2.Record({
    "id": MessageId2,
    "isModerated": IDL2.Bool,
    "content": IDL2.Text,
    "channelId": ChannelId2,
    "timestamp": Timestamp2,
    "senderId": UserId2
  });
  const UserProfilePublic2 = IDL2.Record({
    "principal": UserId2,
    "reputationScore": IDL2.Int,
    "username": IDL2.Text,
    "createdAt": Timestamp2,
    "tier": ReputationTier2,
    "contributionCount": IDL2.Nat
  });
  const ReputationEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "timestamp": Timestamp2,
    "actorPrincipal": IDL2.Opt(UserId2),
    "amount": IDL2.Int,
    "reason": IDL2.Text
  });
  const ResponseId2 = IDL2.Nat;
  const ResponseType2 = IDL2.Variant({
    "requesting": IDL2.Null,
    "canHelp": IDL2.Null,
    "offering": IDL2.Null,
    "interested": IDL2.Null
  });
  const ResourceResponsePublic2 = IDL2.Record({
    "id": ResponseId2,
    "resourceId": ResourceId2,
    "isRead": IDL2.Bool,
    "message": IDL2.Text,
    "timestamp": Timestamp2,
    "responseType": ResponseType2,
    "responderId": UserId2
  });
  const ThreadSummary2 = IDL2.Record({
    "lastMessage": IDL2.Text,
    "otherUser": UserId2,
    "unreadCount": IDL2.Nat,
    "lastTimestamp": Timestamp2
  });
  const VerifiedApplicationPublic2 = IDL2.Record({
    "id": IDL2.Nat,
    "status": IDL2.Variant({
      "pending": IDL2.Null,
      "approved": IDL2.Null,
      "rejected": IDL2.Null
    }),
    "appliedAt": Timestamp2,
    "applicantId": UserId2,
    "rejectionReason": IDL2.Opt(IDL2.Text),
    "reviewedAt": IDL2.Opt(Timestamp2),
    "endorsementsCount": IDL2.Nat
  });
  const PublicUserProfile2 = IDL2.Record({
    "principal": UserId2,
    "reputationScore": IDL2.Int,
    "username": IDL2.Text,
    "flagsReceived": IDL2.Nat,
    "tier": ReputationTier2,
    "contributionCount": IDL2.Nat,
    "isVerified": IDL2.Bool,
    "isNewAccount": IDL2.Bool,
    "accountAgeInDays": IDL2.Nat
  });
  return IDL2.Service({
    "analyzeActivityPatterns": IDL2.Func([], [IDL2.Text], []),
    "approveVerified": IDL2.Func([UserId2], [IDL2.Text], []),
    "createAidPoint": IDL2.Func(
      [
        IDL2.Variant({
          "food": IDL2.Null,
          "shelter": IDL2.Null,
          "water": IDL2.Null
        }),
        IDL2.Text,
        IDL2.Float64,
        IDL2.Float64,
        IDL2.Text
      ],
      [AidPointPublic2],
      []
    ),
    "createAlert": IDL2.Func(
      [IDL2.Text, IDL2.Text, AlertType2, AlertSeverity2, IDL2.Text, IDL2.Text],
      [AlertPublic2],
      []
    ),
    "createChannel": IDL2.Func(
      [IDL2.Text, IDL2.Text, ChannelType2],
      [Channel2],
      []
    ),
    "createInfoPost": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text],
      [InfoPostPublic2],
      []
    ),
    "createResource": IDL2.Func(
      [ResourceType2, IDL2.Text, IDL2.Text, IDL2.Text, OfferType2],
      [ResourcePublic2],
      []
    ),
    "endorseUser": IDL2.Func([UserId2, IDL2.Text], [IDL2.Text], []),
    "flagUser": IDL2.Func([UserId2, IDL2.Text, FlagSeverity2], [IDL2.Nat], []),
    "getAlert": IDL2.Func([AlertId2], [IDL2.Opt(AlertPublic2)], ["query"]),
    "getAnomalyReports": IDL2.Func(
      [],
      [IDL2.Vec(AnomalyReportPublic2)],
      ["query"]
    ),
    "getDirectThreadMessages": IDL2.Func(
      [UserId2],
      [IDL2.Vec(DirectMessagePublic2)],
      ["query"]
    ),
    "getEndorsementRequests": IDL2.Func(
      [],
      [IDL2.Vec(EndorsementPublic2)],
      ["query"]
    ),
    "getFlagsAgainst": IDL2.Func(
      [UserId2],
      [IDL2.Vec(UserFlagPublic2)],
      ["query"]
    ),
    "getMessages": IDL2.Func(
      [ChannelId2, IDL2.Nat, IDL2.Nat],
      [IDL2.Vec(MessagePublic2)],
      ["query"]
    ),
    "getMyEndorsements": IDL2.Func([], [IDL2.Vec(EndorsementPublic2)], ["query"]),
    "getMyEndorsementsGiven": IDL2.Func(
      [],
      [IDL2.Vec(EndorsementPublic2)],
      ["query"]
    ),
    "getMyFlags": IDL2.Func([], [IDL2.Vec(UserFlagPublic2)], ["query"]),
    "getMyFlagsGiven": IDL2.Func([], [IDL2.Vec(UserFlagPublic2)], ["query"]),
    "getMyProfile": IDL2.Func([], [IDL2.Opt(UserProfilePublic2)], ["query"]),
    "getMyReputationLog": IDL2.Func([], [IDL2.Vec(ReputationEntry2)], ["query"]),
    "getMyResourceNotifications": IDL2.Func(
      [],
      [IDL2.Vec(ResourceResponsePublic2)],
      ["query"]
    ),
    "getMyThreads": IDL2.Func([], [IDL2.Vec(ThreadSummary2)], ["query"]),
    "getPendingVerifiedApplications": IDL2.Func(
      [],
      [IDL2.Vec(VerifiedApplicationPublic2)],
      ["query"]
    ),
    "getPublicProfile": IDL2.Func(
      [UserId2],
      [IDL2.Opt(PublicUserProfile2)],
      ["query"]
    ),
    "getUnreadDirectMessageCount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getUnreadNotificationCount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getUserProfile": IDL2.Func(
      [UserId2],
      [IDL2.Opt(UserProfilePublic2)],
      ["query"]
    ),
    "isNewAccount": IDL2.Func([], [IDL2.Bool], ["query"]),
    "listAidPoints": IDL2.Func([], [IDL2.Vec(AidPointPublic2)], ["query"]),
    "listAlerts": IDL2.Func([], [IDL2.Vec(AlertPublic2)], ["query"]),
    "listChannels": IDL2.Func([], [IDL2.Vec(Channel2)], ["query"]),
    "listInfoPosts": IDL2.Func([], [IDL2.Vec(InfoPostPublic2)], ["query"]),
    "listResourceResponses": IDL2.Func(
      [ResourceId2],
      [IDL2.Vec(ResourceResponsePublic2)],
      ["query"]
    ),
    "listResources": IDL2.Func(
      [IDL2.Opt(ResourceType2), IDL2.Opt(OfferType2)],
      [IDL2.Vec(ResourcePublic2)],
      ["query"]
    ),
    "markDirectMessageRead": IDL2.Func([DirectMessageId2], [], []),
    "markNotificationRead": IDL2.Func([ResponseId2], [], []),
    "moderateMessage": IDL2.Func([MessageId2], [], []),
    "registerOrUpdateProfile": IDL2.Func([IDL2.Text], [UserProfilePublic2], []),
    "rejectVerified": IDL2.Func([UserId2, IDL2.Text], [IDL2.Text], []),
    "requestVerified": IDL2.Func([], [IDL2.Text], []),
    "resolveAlert": IDL2.Func([AlertId2], [], []),
    "resolveAnomalyReport": IDL2.Func([IDL2.Nat, IDL2.Text], [IDL2.Text], []),
    "resolveFlag": IDL2.Func([IDL2.Nat, IDL2.Bool], [], []),
    "respondToResource": IDL2.Func(
      [ResourceId2, ResponseType2, IDL2.Text],
      [ResourceResponsePublic2],
      []
    ),
    "sendDirectMessage": IDL2.Func(
      [UserId2, IDL2.Text],
      [DirectMessagePublic2],
      []
    ),
    "sendMessage": IDL2.Func([ChannelId2, IDL2.Text], [MessagePublic2], []),
    "updateAidPointStatus": IDL2.Func(
      [
        AidPointId2,
        IDL2.Variant({
          "exhausted": IDL2.Null,
          "available": IDL2.Null,
          "limited": IDL2.Null
        })
      ],
      [],
      []
    ),
    "updateInfoPostStatus": IDL2.Func([InfoPostId2, InfoPostStatus2], [], []),
    "updateResourceStatus": IDL2.Func([ResourceId2, ResourceStatus2], [], []),
    "voteInfoPost": IDL2.Func([InfoPostId2, IDL2.Bool], [], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
var ChannelType = /* @__PURE__ */ ((ChannelType2) => {
  ChannelType2["public_"] = "public";
  ChannelType2["restricted"] = "restricted";
  return ChannelType2;
})(ChannelType || {});
var InfoPostStatus = /* @__PURE__ */ ((InfoPostStatus2) => {
  InfoPostStatus2["verified"] = "verified";
  InfoPostStatus2["disputed"] = "disputed";
  InfoPostStatus2["pending"] = "pending";
  return InfoPostStatus2;
})(InfoPostStatus || {});
var OfferType = /* @__PURE__ */ ((OfferType2) => {
  OfferType2["offer"] = "offer";
  OfferType2["request"] = "request";
  return OfferType2;
})(OfferType || {});
var ResourceStatus = /* @__PURE__ */ ((ResourceStatus2) => {
  ResourceStatus2["fulfilled"] = "fulfilled";
  ResourceStatus2["open"] = "open";
  ResourceStatus2["inProgress"] = "inProgress";
  return ResourceStatus2;
})(ResourceStatus || {});
var ResourceType = /* @__PURE__ */ ((ResourceType2) => {
  ResourceType2["food"] = "food";
  ResourceType2["shelter"] = "shelter";
  ResourceType2["water"] = "water";
  return ResourceType2;
})(ResourceType || {});
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async analyzeActivityPatterns() {
    if (this.processError) {
      try {
        const result = await this.actor.analyzeActivityPatterns();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.analyzeActivityPatterns();
      return result;
    }
  }
  async approveVerified(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.approveVerified(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.approveVerified(arg0);
      return result;
    }
  }
  async createAidPoint(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.createAidPoint(to_candid_variant_n1(this._uploadFile, this._downloadFile, arg0), arg1, arg2, arg3, arg4);
        return from_candid_AidPointPublic_n2(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createAidPoint(to_candid_variant_n1(this._uploadFile, this._downloadFile, arg0), arg1, arg2, arg3, arg4);
      return from_candid_AidPointPublic_n2(this._uploadFile, this._downloadFile, result);
    }
  }
  async createAlert(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.createAlert(arg0, arg1, to_candid_AlertType_n6(this._uploadFile, this._downloadFile, arg2), to_candid_AlertSeverity_n8(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
        return from_candid_AlertPublic_n10(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createAlert(arg0, arg1, to_candid_AlertType_n6(this._uploadFile, this._downloadFile, arg2), to_candid_AlertSeverity_n8(this._uploadFile, this._downloadFile, arg3), arg4, arg5);
      return from_candid_AlertPublic_n10(this._uploadFile, this._downloadFile, result);
    }
  }
  async createChannel(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.createChannel(arg0, arg1, to_candid_ChannelType_n18(this._uploadFile, this._downloadFile, arg2));
        return from_candid_Channel_n20(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createChannel(arg0, arg1, to_candid_ChannelType_n18(this._uploadFile, this._downloadFile, arg2));
      return from_candid_Channel_n20(this._uploadFile, this._downloadFile, result);
    }
  }
  async createInfoPost(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.createInfoPost(arg0, arg1, arg2);
        return from_candid_InfoPostPublic_n24(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createInfoPost(arg0, arg1, arg2);
      return from_candid_InfoPostPublic_n24(this._uploadFile, this._downloadFile, result);
    }
  }
  async createResource(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.createResource(to_candid_ResourceType_n28(this._uploadFile, this._downloadFile, arg0), arg1, arg2, arg3, to_candid_OfferType_n29(this._uploadFile, this._downloadFile, arg4));
        return from_candid_ResourcePublic_n31(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createResource(to_candid_ResourceType_n28(this._uploadFile, this._downloadFile, arg0), arg1, arg2, arg3, to_candid_OfferType_n29(this._uploadFile, this._downloadFile, arg4));
      return from_candid_ResourcePublic_n31(this._uploadFile, this._downloadFile, result);
    }
  }
  async endorseUser(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.endorseUser(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.endorseUser(arg0, arg1);
      return result;
    }
  }
  async flagUser(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.flagUser(arg0, arg1, to_candid_FlagSeverity_n38(this._uploadFile, this._downloadFile, arg2));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.flagUser(arg0, arg1, to_candid_FlagSeverity_n38(this._uploadFile, this._downloadFile, arg2));
      return result;
    }
  }
  async getAlert(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getAlert(arg0);
        return from_candid_opt_n40(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAlert(arg0);
      return from_candid_opt_n40(this._uploadFile, this._downloadFile, result);
    }
  }
  async getAnomalyReports() {
    if (this.processError) {
      try {
        const result = await this.actor.getAnomalyReports();
        return from_candid_vec_n41(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAnomalyReports();
      return from_candid_vec_n41(this._uploadFile, this._downloadFile, result);
    }
  }
  async getDirectThreadMessages(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getDirectThreadMessages(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getDirectThreadMessages(arg0);
      return result;
    }
  }
  async getEndorsementRequests() {
    if (this.processError) {
      try {
        const result = await this.actor.getEndorsementRequests();
        return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getEndorsementRequests();
      return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFlagsAgainst(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFlagsAgainst(arg0);
        return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFlagsAgainst(arg0);
      return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMessages(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.getMessages(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMessages(arg0, arg1, arg2);
      return result;
    }
  }
  async getMyEndorsements() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyEndorsements();
        return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyEndorsements();
      return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyEndorsementsGiven() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyEndorsementsGiven();
        return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyEndorsementsGiven();
      return from_candid_vec_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyFlags() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyFlags();
        return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyFlags();
      return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyFlagsGiven() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyFlagsGiven();
        return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyFlagsGiven();
      return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyProfile() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyProfile();
        return from_candid_opt_n61(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyProfile();
      return from_candid_opt_n61(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyReputationLog() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyReputationLog();
        return from_candid_vec_n64(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyReputationLog();
      return from_candid_vec_n64(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyResourceNotifications() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyResourceNotifications();
        return from_candid_vec_n68(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyResourceNotifications();
      return from_candid_vec_n68(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyThreads() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyThreads();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyThreads();
      return result;
    }
  }
  async getPendingVerifiedApplications() {
    if (this.processError) {
      try {
        const result = await this.actor.getPendingVerifiedApplications();
        return from_candid_vec_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPendingVerifiedApplications();
      return from_candid_vec_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPublicProfile(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPublicProfile(arg0);
        return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPublicProfile(arg0);
      return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
    }
  }
  async getUnreadDirectMessageCount() {
    if (this.processError) {
      try {
        const result = await this.actor.getUnreadDirectMessageCount();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getUnreadDirectMessageCount();
      return result;
    }
  }
  async getUnreadNotificationCount() {
    if (this.processError) {
      try {
        const result = await this.actor.getUnreadNotificationCount();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getUnreadNotificationCount();
      return result;
    }
  }
  async getUserProfile(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getUserProfile(arg0);
        return from_candid_opt_n61(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getUserProfile(arg0);
      return from_candid_opt_n61(this._uploadFile, this._downloadFile, result);
    }
  }
  async isNewAccount() {
    if (this.processError) {
      try {
        const result = await this.actor.isNewAccount();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.isNewAccount();
      return result;
    }
  }
  async listAidPoints() {
    if (this.processError) {
      try {
        const result = await this.actor.listAidPoints();
        return from_candid_vec_n81(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAidPoints();
      return from_candid_vec_n81(this._uploadFile, this._downloadFile, result);
    }
  }
  async listAlerts() {
    if (this.processError) {
      try {
        const result = await this.actor.listAlerts();
        return from_candid_vec_n82(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAlerts();
      return from_candid_vec_n82(this._uploadFile, this._downloadFile, result);
    }
  }
  async listChannels() {
    if (this.processError) {
      try {
        const result = await this.actor.listChannels();
        return from_candid_vec_n83(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listChannels();
      return from_candid_vec_n83(this._uploadFile, this._downloadFile, result);
    }
  }
  async listInfoPosts() {
    if (this.processError) {
      try {
        const result = await this.actor.listInfoPosts();
        return from_candid_vec_n84(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listInfoPosts();
      return from_candid_vec_n84(this._uploadFile, this._downloadFile, result);
    }
  }
  async listResourceResponses(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listResourceResponses(arg0);
        return from_candid_vec_n68(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listResourceResponses(arg0);
      return from_candid_vec_n68(this._uploadFile, this._downloadFile, result);
    }
  }
  async listResources(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.listResources(to_candid_opt_n85(this._uploadFile, this._downloadFile, arg0), to_candid_opt_n86(this._uploadFile, this._downloadFile, arg1));
        return from_candid_vec_n87(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listResources(to_candid_opt_n85(this._uploadFile, this._downloadFile, arg0), to_candid_opt_n86(this._uploadFile, this._downloadFile, arg1));
      return from_candid_vec_n87(this._uploadFile, this._downloadFile, result);
    }
  }
  async markDirectMessageRead(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.markDirectMessageRead(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.markDirectMessageRead(arg0);
      return result;
    }
  }
  async markNotificationRead(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.markNotificationRead(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.markNotificationRead(arg0);
      return result;
    }
  }
  async moderateMessage(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.moderateMessage(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.moderateMessage(arg0);
      return result;
    }
  }
  async registerOrUpdateProfile(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.registerOrUpdateProfile(arg0);
        return from_candid_UserProfilePublic_n62(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.registerOrUpdateProfile(arg0);
      return from_candid_UserProfilePublic_n62(this._uploadFile, this._downloadFile, result);
    }
  }
  async rejectVerified(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.rejectVerified(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.rejectVerified(arg0, arg1);
      return result;
    }
  }
  async requestVerified() {
    if (this.processError) {
      try {
        const result = await this.actor.requestVerified();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.requestVerified();
      return result;
    }
  }
  async resolveAlert(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.resolveAlert(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.resolveAlert(arg0);
      return result;
    }
  }
  async resolveAnomalyReport(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.resolveAnomalyReport(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.resolveAnomalyReport(arg0, arg1);
      return result;
    }
  }
  async resolveFlag(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.resolveFlag(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.resolveFlag(arg0, arg1);
      return result;
    }
  }
  async respondToResource(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.respondToResource(arg0, to_candid_ResponseType_n88(this._uploadFile, this._downloadFile, arg1), arg2);
        return from_candid_ResourceResponsePublic_n69(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.respondToResource(arg0, to_candid_ResponseType_n88(this._uploadFile, this._downloadFile, arg1), arg2);
      return from_candid_ResourceResponsePublic_n69(this._uploadFile, this._downloadFile, result);
    }
  }
  async sendDirectMessage(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.sendDirectMessage(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.sendDirectMessage(arg0, arg1);
      return result;
    }
  }
  async sendMessage(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.sendMessage(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.sendMessage(arg0, arg1);
      return result;
    }
  }
  async updateAidPointStatus(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateAidPointStatus(arg0, to_candid_variant_n90(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateAidPointStatus(arg0, to_candid_variant_n90(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async updateInfoPostStatus(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateInfoPostStatus(arg0, to_candid_InfoPostStatus_n91(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateInfoPostStatus(arg0, to_candid_InfoPostStatus_n91(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async updateResourceStatus(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateResourceStatus(arg0, to_candid_ResourceStatus_n93(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateResourceStatus(arg0, to_candid_ResourceStatus_n93(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async voteInfoPost(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.voteInfoPost(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.voteInfoPost(arg0, arg1);
      return result;
    }
  }
}
function from_candid_AidPointPublic_n2(_uploadFile, _downloadFile, value) {
  return from_candid_record_n3(_uploadFile, _downloadFile, value);
}
function from_candid_AlertPublic_n10(_uploadFile, _downloadFile, value) {
  return from_candid_record_n11(_uploadFile, _downloadFile, value);
}
function from_candid_AlertSeverity_n16(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n17(_uploadFile, _downloadFile, value);
}
function from_candid_AlertStatus_n12(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n13(_uploadFile, _downloadFile, value);
}
function from_candid_AlertType_n14(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n15(_uploadFile, _downloadFile, value);
}
function from_candid_AnomalyPattern_n45(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n46(_uploadFile, _downloadFile, value);
}
function from_candid_AnomalyReportPublic_n42(_uploadFile, _downloadFile, value) {
  return from_candid_record_n43(_uploadFile, _downloadFile, value);
}
function from_candid_AnomalySeverity_n48(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n17(_uploadFile, _downloadFile, value);
}
function from_candid_ChannelType_n22(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n23(_uploadFile, _downloadFile, value);
}
function from_candid_Channel_n20(_uploadFile, _downloadFile, value) {
  return from_candid_record_n21(_uploadFile, _downloadFile, value);
}
function from_candid_EndorsementPublic_n50(_uploadFile, _downloadFile, value) {
  return from_candid_record_n51(_uploadFile, _downloadFile, value);
}
function from_candid_FlagSeverity_n59(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n60(_uploadFile, _downloadFile, value);
}
function from_candid_FlagStatus_n57(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n58(_uploadFile, _downloadFile, value);
}
function from_candid_InfoPostPublic_n24(_uploadFile, _downloadFile, value) {
  return from_candid_record_n25(_uploadFile, _downloadFile, value);
}
function from_candid_InfoPostStatus_n26(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n27(_uploadFile, _downloadFile, value);
}
function from_candid_OfferType_n35(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n36(_uploadFile, _downloadFile, value);
}
function from_candid_PublicUserProfile_n79(_uploadFile, _downloadFile, value) {
  return from_candid_record_n80(_uploadFile, _downloadFile, value);
}
function from_candid_ReputationEntry_n65(_uploadFile, _downloadFile, value) {
  return from_candid_record_n66(_uploadFile, _downloadFile, value);
}
function from_candid_ReputationTier_n52(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n53(_uploadFile, _downloadFile, value);
}
function from_candid_ResourcePublic_n31(_uploadFile, _downloadFile, value) {
  return from_candid_record_n32(_uploadFile, _downloadFile, value);
}
function from_candid_ResourceResponsePublic_n69(_uploadFile, _downloadFile, value) {
  return from_candid_record_n70(_uploadFile, _downloadFile, value);
}
function from_candid_ResourceStatus_n33(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n34(_uploadFile, _downloadFile, value);
}
function from_candid_ResourceType_n37(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n5(_uploadFile, _downloadFile, value);
}
function from_candid_ResponseType_n71(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n72(_uploadFile, _downloadFile, value);
}
function from_candid_UserFlagPublic_n55(_uploadFile, _downloadFile, value) {
  return from_candid_record_n56(_uploadFile, _downloadFile, value);
}
function from_candid_UserProfilePublic_n62(_uploadFile, _downloadFile, value) {
  return from_candid_record_n63(_uploadFile, _downloadFile, value);
}
function from_candid_VerifiedApplicationPublic_n74(_uploadFile, _downloadFile, value) {
  return from_candid_record_n75(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n40(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_AlertPublic_n10(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n47(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n61(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_UserProfilePublic_n62(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n67(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n77(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n78(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_PublicUserProfile_n79(_uploadFile, _downloadFile, value[0]);
}
function from_candid_record_n11(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: from_candid_AlertStatus_n12(_uploadFile, _downloadFile, value.status),
    alertType: from_candid_AlertType_n14(_uploadFile, _downloadFile, value.alertType),
    title: value.title,
    source: value.source,
    createdBy: value.createdBy,
    description: value.description,
    timestamp: value.timestamp,
    severity: from_candid_AlertSeverity_n16(_uploadFile, _downloadFile, value.severity),
    location: value.location
  };
}
function from_candid_record_n21(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    channelType: from_candid_ChannelType_n22(_uploadFile, _downloadFile, value.channelType),
    name: value.name,
    createdAt: value.createdAt,
    createdBy: value.createdBy,
    description: value.description
  };
}
function from_candid_record_n25(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    upvotes: value.upvotes,
    status: from_candid_InfoPostStatus_n26(_uploadFile, _downloadFile, value.status),
    aiTrustScore: value.aiTrustScore,
    title: value.title,
    content: value.content,
    source: value.source,
    timestamp: value.timestamp,
    downvotes: value.downvotes,
    authorPrincipal: value.authorPrincipal
  };
}
function from_candid_record_n3(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    lat: value.lat,
    lng: value.lng,
    status: from_candid_variant_n4(_uploadFile, _downloadFile, value.status),
    contactInfo: value.contactInfo,
    createdBy: value.createdBy,
    aidType: from_candid_variant_n5(_uploadFile, _downloadFile, value.aidType),
    timestamp: value.timestamp,
    quantity: value.quantity
  };
}
function from_candid_record_n32(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: from_candid_ResourceStatus_n33(_uploadFile, _downloadFile, value.status),
    offerType: from_candid_OfferType_n35(_uploadFile, _downloadFile, value.offerType),
    description: value.description,
    posterReputation: value.posterReputation,
    resourceType: from_candid_ResourceType_n37(_uploadFile, _downloadFile, value.resourceType),
    timestamp: value.timestamp,
    quantity: value.quantity,
    posterPrincipal: value.posterPrincipal,
    location: value.location
  };
}
function from_candid_record_n43(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: from_candid_variant_n44(_uploadFile, _downloadFile, value.status),
    affectedPrincipals: value.affectedPrincipals,
    patternType: from_candid_AnomalyPattern_n45(_uploadFile, _downloadFile, value.patternType),
    detectedAt: value.detectedAt,
    resolution: record_opt_to_undefined(from_candid_opt_n47(_uploadFile, _downloadFile, value.resolution)),
    details: value.details,
    severity: from_candid_AnomalySeverity_n48(_uploadFile, _downloadFile, value.severity)
  };
}
function from_candid_record_n51(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    endorserTier: from_candid_ReputationTier_n52(_uploadFile, _downloadFile, value.endorserTier),
    timestamp: value.timestamp,
    endorseeId: value.endorseeId,
    endorserId: value.endorserId
  };
}
function from_candid_record_n56(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: from_candid_FlagStatus_n57(_uploadFile, _downloadFile, value.status),
    reporterId: value.reporterId,
    timestamp: value.timestamp,
    severity: from_candid_FlagSeverity_n59(_uploadFile, _downloadFile, value.severity),
    targetId: value.targetId,
    reason: value.reason
  };
}
function from_candid_record_n63(_uploadFile, _downloadFile, value) {
  return {
    principal: value.principal,
    reputationScore: value.reputationScore,
    username: value.username,
    createdAt: value.createdAt,
    tier: from_candid_ReputationTier_n52(_uploadFile, _downloadFile, value.tier),
    contributionCount: value.contributionCount
  };
}
function from_candid_record_n66(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    timestamp: value.timestamp,
    actorPrincipal: record_opt_to_undefined(from_candid_opt_n67(_uploadFile, _downloadFile, value.actorPrincipal)),
    amount: value.amount,
    reason: value.reason
  };
}
function from_candid_record_n70(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    resourceId: value.resourceId,
    isRead: value.isRead,
    message: value.message,
    timestamp: value.timestamp,
    responseType: from_candid_ResponseType_n71(_uploadFile, _downloadFile, value.responseType),
    responderId: value.responderId
  };
}
function from_candid_record_n75(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: from_candid_variant_n76(_uploadFile, _downloadFile, value.status),
    appliedAt: value.appliedAt,
    applicantId: value.applicantId,
    rejectionReason: record_opt_to_undefined(from_candid_opt_n47(_uploadFile, _downloadFile, value.rejectionReason)),
    reviewedAt: record_opt_to_undefined(from_candid_opt_n77(_uploadFile, _downloadFile, value.reviewedAt)),
    endorsementsCount: value.endorsementsCount
  };
}
function from_candid_record_n80(_uploadFile, _downloadFile, value) {
  return {
    principal: value.principal,
    reputationScore: value.reputationScore,
    username: value.username,
    flagsReceived: value.flagsReceived,
    tier: from_candid_ReputationTier_n52(_uploadFile, _downloadFile, value.tier),
    contributionCount: value.contributionCount,
    isVerified: value.isVerified,
    isNewAccount: value.isNewAccount,
    accountAgeInDays: value.accountAgeInDays
  };
}
function from_candid_variant_n13(_uploadFile, _downloadFile, value) {
  return "resolved" in value ? "resolved" : "active" in value ? "active" : value;
}
function from_candid_variant_n15(_uploadFile, _downloadFile, value) {
  return "food" in value ? "food" : "info" in value ? "info" : "threat" in value ? "threat" : "shelter" in value ? "shelter" : "water" in value ? "water" : "medical" in value ? "medical" : value;
}
function from_candid_variant_n17(_uploadFile, _downloadFile, value) {
  return "low" in value ? "low" : "high" in value ? "high" : "critical" in value ? "critical" : "medium" in value ? "medium" : value;
}
function from_candid_variant_n23(_uploadFile, _downloadFile, value) {
  return "public" in value ? ChannelType.public : "restricted" in value ? "restricted" : value;
}
function from_candid_variant_n27(_uploadFile, _downloadFile, value) {
  return "verified" in value ? "verified" : "disputed" in value ? "disputed" : "pending" in value ? "pending" : value;
}
function from_candid_variant_n34(_uploadFile, _downloadFile, value) {
  return "fulfilled" in value ? "fulfilled" : "open" in value ? "open" : "inProgress" in value ? "inProgress" : value;
}
function from_candid_variant_n36(_uploadFile, _downloadFile, value) {
  return "offer" in value ? "offer" : "request" in value ? "request" : value;
}
function from_candid_variant_n4(_uploadFile, _downloadFile, value) {
  return "exhausted" in value ? "exhausted" : "available" in value ? "available" : "limited" in value ? "limited" : value;
}
function from_candid_variant_n44(_uploadFile, _downloadFile, value) {
  return "resolved" in value ? "resolved" : "investigating" in value ? "investigating" : "open" in value ? "open" : value;
}
function from_candid_variant_n46(_uploadFile, _downloadFile, value) {
  return "coordinatedAttack" in value ? "coordinatedAttack" : "simultaneousActivation" in value ? "simultaneousActivation" : "massSubmission" in value ? "massSubmission" : "identicalContent" in value ? "identicalContent" : value;
}
function from_candid_variant_n5(_uploadFile, _downloadFile, value) {
  return "food" in value ? "food" : "shelter" in value ? "shelter" : "water" in value ? "water" : value;
}
function from_candid_variant_n53(_uploadFile, _downloadFile, value) {
  return "verified" in value ? "verified" : "bronze" in value ? "bronze" : "gold" in value ? "gold" : "silver" in value ? "silver" : value;
}
function from_candid_variant_n58(_uploadFile, _downloadFile, value) {
  return "pending" in value ? "pending" : "overturned" in value ? "overturned" : "confirmed" in value ? "confirmed" : value;
}
function from_candid_variant_n60(_uploadFile, _downloadFile, value) {
  return "low" in value ? "low" : "high" in value ? "high" : "medium" in value ? "medium" : value;
}
function from_candid_variant_n72(_uploadFile, _downloadFile, value) {
  return "requesting" in value ? "requesting" : "canHelp" in value ? "canHelp" : "offering" in value ? "offering" : "interested" in value ? "interested" : value;
}
function from_candid_variant_n76(_uploadFile, _downloadFile, value) {
  return "pending" in value ? "pending" : "approved" in value ? "approved" : "rejected" in value ? "rejected" : value;
}
function from_candid_vec_n41(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_AnomalyReportPublic_n42(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n49(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_EndorsementPublic_n50(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n54(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_UserFlagPublic_n55(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n64(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ReputationEntry_n65(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n68(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ResourceResponsePublic_n69(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n73(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_VerifiedApplicationPublic_n74(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n81(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_AidPointPublic_n2(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n82(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_AlertPublic_n10(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n83(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Channel_n20(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n84(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_InfoPostPublic_n24(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n87(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ResourcePublic_n31(_uploadFile, _downloadFile, x));
}
function to_candid_AlertSeverity_n8(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n9(_uploadFile, _downloadFile, value);
}
function to_candid_AlertType_n6(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n7(_uploadFile, _downloadFile, value);
}
function to_candid_ChannelType_n18(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n19(_uploadFile, _downloadFile, value);
}
function to_candid_FlagSeverity_n38(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n39(_uploadFile, _downloadFile, value);
}
function to_candid_InfoPostStatus_n91(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n92(_uploadFile, _downloadFile, value);
}
function to_candid_OfferType_n29(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n30(_uploadFile, _downloadFile, value);
}
function to_candid_ResourceStatus_n93(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n94(_uploadFile, _downloadFile, value);
}
function to_candid_ResourceType_n28(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n1(_uploadFile, _downloadFile, value);
}
function to_candid_ResponseType_n88(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n89(_uploadFile, _downloadFile, value);
}
function to_candid_opt_n85(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(to_candid_ResourceType_n28(_uploadFile, _downloadFile, value));
}
function to_candid_opt_n86(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(to_candid_OfferType_n29(_uploadFile, _downloadFile, value));
}
function to_candid_variant_n1(_uploadFile, _downloadFile, value) {
  return value == "food" ? {
    food: null
  } : value == "shelter" ? {
    shelter: null
  } : value == "water" ? {
    water: null
  } : value;
}
function to_candid_variant_n19(_uploadFile, _downloadFile, value) {
  return value == ChannelType.public ? {
    public_: null
  } : value == "restricted" ? {
    restricted: null
  } : value;
}
function to_candid_variant_n30(_uploadFile, _downloadFile, value) {
  return value == "offer" ? {
    offer: null
  } : value == "request" ? {
    request: null
  } : value;
}
function to_candid_variant_n39(_uploadFile, _downloadFile, value) {
  return value == "low" ? {
    low: null
  } : value == "high" ? {
    high: null
  } : value == "medium" ? {
    medium: null
  } : value;
}
function to_candid_variant_n7(_uploadFile, _downloadFile, value) {
  return value == "food" ? {
    food: null
  } : value == "info" ? {
    info: null
  } : value == "threat" ? {
    threat: null
  } : value == "shelter" ? {
    shelter: null
  } : value == "water" ? {
    water: null
  } : value == "medical" ? {
    medical: null
  } : value;
}
function to_candid_variant_n89(_uploadFile, _downloadFile, value) {
  return value == "requesting" ? {
    requesting: null
  } : value == "canHelp" ? {
    canHelp: null
  } : value == "offering" ? {
    offering: null
  } : value == "interested" ? {
    interested: null
  } : value;
}
function to_candid_variant_n9(_uploadFile, _downloadFile, value) {
  return value == "low" ? {
    low: null
  } : value == "high" ? {
    high: null
  } : value == "critical" ? {
    critical: null
  } : value == "medium" ? {
    medium: null
  } : value;
}
function to_candid_variant_n90(_uploadFile, _downloadFile, value) {
  return value == "exhausted" ? {
    exhausted: null
  } : value == "available" ? {
    available: null
  } : value == "limited" ? {
    limited: null
  } : value;
}
function to_candid_variant_n92(_uploadFile, _downloadFile, value) {
  return value == "verified" ? {
    verified: null
  } : value == "disputed" ? {
    disputed: null
  } : value == "pending" ? {
    pending: null
  } : value;
}
function to_candid_variant_n94(_uploadFile, _downloadFile, value) {
  return value == "fulfilled" ? {
    fulfilled: null
  } : value == "open" ? {
    open: null
  } : value == "inProgress" ? {
    inProgress: null
  } : value;
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
var AnomalySeverity = /* @__PURE__ */ ((AnomalySeverity2) => {
  AnomalySeverity2["low"] = "low";
  AnomalySeverity2["medium"] = "medium";
  AnomalySeverity2["high"] = "high";
  AnomalySeverity2["critical"] = "critical";
  return AnomalySeverity2;
})(AnomalySeverity || {});
var AnomalyPattern = /* @__PURE__ */ ((AnomalyPattern2) => {
  AnomalyPattern2["massSubmission"] = "massSubmission";
  AnomalyPattern2["identicalContent"] = "identicalContent";
  AnomalyPattern2["simultaneousActivation"] = "simultaneousActivation";
  AnomalyPattern2["coordinatedAttack"] = "coordinatedAttack";
  return AnomalyPattern2;
})(AnomalyPattern || {});
var AnomalyStatus = /* @__PURE__ */ ((AnomalyStatus2) => {
  AnomalyStatus2["open"] = "open";
  AnomalyStatus2["investigating"] = "investigating";
  AnomalyStatus2["resolved"] = "resolved";
  return AnomalyStatus2;
})(AnomalyStatus || {});
var VerifiedApplicationStatus = /* @__PURE__ */ ((VerifiedApplicationStatus2) => {
  VerifiedApplicationStatus2["pending"] = "pending";
  VerifiedApplicationStatus2["approved"] = "approved";
  VerifiedApplicationStatus2["rejected"] = "rejected";
  return VerifiedApplicationStatus2;
})(VerifiedApplicationStatus || {});
function useBackendActor() {
  return useActor(createActor);
}
function useListResources(resourceType = null, offerType = null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["resources", resourceType, offerType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listResources(resourceType, offerType);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateResource() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createResource(
        params.resourceType,
        params.quantity,
        params.location,
        params.description,
        params.offerType
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
    }
  });
}
function useUpdateResourceStatus() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateResourceStatus(params.resourceId, params.status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
    }
  });
}
function useRespondToResource() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.respondToResource(
        params.resourceId,
        params.responseType,
        params.message
      );
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["resourceResponses", variables.resourceId.toString()]
      });
      queryClient.invalidateQueries({ queryKey: ["myNotifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    }
  });
}
function useListResourceResponses(resourceId) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["resourceResponses", resourceId == null ? void 0 : resourceId.toString()],
    queryFn: async () => {
      if (!actor || resourceId === null) return [];
      return actor.listResourceResponses(resourceId);
    },
    enabled: !!actor && !isFetching && resourceId !== null
  });
}
function useMyResourceNotifications() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myNotifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyResourceNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 1e4
  });
}
function useUnreadNotificationCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["unreadCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadNotificationCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 1e4
  });
}
function useMarkNotificationRead() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (responseId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markNotificationRead(responseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myNotifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    }
  });
}
function useListInfoPosts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["infoPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInfoPosts();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateInfoPost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createInfoPost(params.title, params.content, params.source);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["infoPosts"] });
    }
  });
}
function useVoteInfoPost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.voteInfoPost(params.postId, params.isUpvote);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["infoPosts"] });
    }
  });
}
function useMyProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useListAlerts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["alerts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlerts();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4
  });
}
function useListAidPoints() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["aidPoints"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAidPoints();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4
  });
}
function useGetMyThreads() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["dmThreads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyThreads();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 1e4
  });
}
function useGetDirectThreadMessages(otherUser) {
  const { actor, isFetching } = useBackendActor();
  const otherUserText = (otherUser == null ? void 0 : otherUser.toText()) ?? null;
  return useQuery({
    queryKey: ["dmMessages", otherUserText],
    queryFn: async () => {
      if (!actor || !otherUser) return [];
      return actor.getDirectThreadMessages(otherUser);
    },
    enabled: !!actor && !isFetching && otherUser !== null,
    refetchInterval: 5e3
  });
}
function useSendDirectMessage() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendDirectMessage(params.recipient, params.content);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["dmMessages", variables.recipient.toText()]
      });
      queryClient.invalidateQueries({ queryKey: ["dmThreads"] });
    }
  });
}
function useMarkDirectMessageRead() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (messageId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markDirectMessageRead(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dmThreads"] });
      queryClient.invalidateQueries({ queryKey: ["dmUnreadCount"] });
    }
  });
}
function useGetUnreadDirectMessageCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["dmUnreadCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadDirectMessageCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 1e4
  });
}
function useCreateAidPoint() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createAidPoint(
        params.aidType,
        String(params.quantity),
        params.lat,
        params.lng,
        params.contactInfo
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aidPoints"] });
    }
  });
}
function useIsNewAccount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["isNewAccount"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isNewAccount();
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function useMyReputationLog() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myReputationLog"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyReputationLog();
    },
    enabled: !!actor && !isFetching
  });
}
function useMyFlags() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myFlags"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFlags();
    },
    enabled: !!actor && !isFetching
  });
}
function useFlagUser() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.flagUser(params.targetId, params.reason, params.severity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myFlags"] });
      queryClient.invalidateQueries({ queryKey: ["myFlagsGiven"] });
    }
  });
}
function useMyEndorsements() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myEndorsements"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching
  });
}
function useMyEndorsementsGiven() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["myEndorsementsGiven"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching
  });
}
function useEndorseUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params) => {
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myEndorsementsGiven"] });
      queryClient.invalidateQueries({ queryKey: ["endorsementRequests"] });
    }
  });
}
function useRequestVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await new Promise((r) => setTimeout(r, 800));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"]
      });
    }
  });
}
function useGetPendingVerifiedApplications() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["pendingVerifiedApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching
  });
}
function useApproveVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_applicantId) => {
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"]
      });
    }
  });
}
function useRejectVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params) => {
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"]
      });
    }
  });
}
function useGetAnomalyReports() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["anomalyReports"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4
  });
}
function useAnalyzeActivityPatterns() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await new Promise((r) => setTimeout(r, 1500));
      return [];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["anomalyReports"] });
    }
  });
}
function useResolveAnomalyReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params) => {
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["anomalyReports"] });
    }
  });
}
export {
  ResourceStatus as $,
  useMyReputationLog as A,
  useMyFlags as B,
  useMyEndorsements as C,
  useMyEndorsementsGiven as D,
  useGetAnomalyReports as E,
  useGetPendingVerifiedApplications as F,
  useAnalyzeActivityPatterns as G,
  useRequestVerified as H,
  InfoPostStatus as I,
  useResolveAnomalyReport as J,
  AnomalyStatus as K,
  useApproveVerified as L,
  useRejectVerified as M,
  useFlagUser as N,
  useEndorseUser as O,
  Primitive as P,
  AnomalySeverity as Q,
  AnomalyPattern as R,
  OfferType as S,
  Textarea as T,
  ResourceType as U,
  VerifiedApplicationStatus as V,
  useCreateResource as W,
  useUpdateResourceStatus as X,
  useMyResourceNotifications as Y,
  useUnreadNotificationCount as Z,
  useMarkNotificationRead as _,
  useListAidPoints as a,
  useListResourceResponses as a0,
  useRespondToResource as a1,
  dispatchDiscreteCustomEvent as a2,
  createContext2 as a3,
  useIsNewAccount as b,
  useCreateAidPoint as c,
  useLayoutEffect2 as d,
  useListInfoPosts as e,
  useCreateInfoPost as f,
  useVoteInfoPost as g,
  createContextScope as h,
  createSlot as i,
  useId as j,
  composeEventHandlers as k,
  useControllableState as l,
  useCallbackRef as m,
  Presence as n,
  useActor as o,
  useQuery as p,
  useGetUnreadDirectMessageCount as q,
  useMutation as r,
  useGetMyThreads as s,
  useGetDirectThreadMessages as t,
  useListAlerts as u,
  useSendDirectMessage as v,
  useMarkDirectMessageRead as w,
  createActor as x,
  useMyProfile as y,
  useListResources as z
};
