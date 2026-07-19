package com.notes.app.grpc;

import static io.grpc.MethodDescriptor.generateFullMethodName;

/**
 */
@javax.annotation.Generated(
    value = "by gRPC proto compiler (version 1.61.0)",
    comments = "Source: note_summary.proto")
@io.grpc.stub.annotations.GrpcGenerated
public final class NoteSummaryServiceGrpc {

  private NoteSummaryServiceGrpc() {}

  public static final java.lang.String SERVICE_NAME = "NoteSummaryService";

  // Static method descriptors that strictly reflect the proto.
  private static volatile io.grpc.MethodDescriptor<com.notes.app.grpc.NoteSummaryRequest,
      com.notes.app.grpc.NoteSummaryResponse> getGetNoteSummaryMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetNoteSummary",
      requestType = com.notes.app.grpc.NoteSummaryRequest.class,
      responseType = com.notes.app.grpc.NoteSummaryResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.notes.app.grpc.NoteSummaryRequest,
      com.notes.app.grpc.NoteSummaryResponse> getGetNoteSummaryMethod() {
    io.grpc.MethodDescriptor<com.notes.app.grpc.NoteSummaryRequest, com.notes.app.grpc.NoteSummaryResponse> getGetNoteSummaryMethod;
    if ((getGetNoteSummaryMethod = NoteSummaryServiceGrpc.getGetNoteSummaryMethod) == null) {
      synchronized (NoteSummaryServiceGrpc.class) {
        if ((getGetNoteSummaryMethod = NoteSummaryServiceGrpc.getGetNoteSummaryMethod) == null) {
          NoteSummaryServiceGrpc.getGetNoteSummaryMethod = getGetNoteSummaryMethod =
              io.grpc.MethodDescriptor.<com.notes.app.grpc.NoteSummaryRequest, com.notes.app.grpc.NoteSummaryResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetNoteSummary"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.notes.app.grpc.NoteSummaryRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.notes.app.grpc.NoteSummaryResponse.getDefaultInstance()))
              .setSchemaDescriptor(new NoteSummaryServiceMethodDescriptorSupplier("GetNoteSummary"))
              .build();
        }
      }
    }
    return getGetNoteSummaryMethod;
  }

  /**
   * Creates a new async stub that supports all call types for the service
   */
  public static NoteSummaryServiceStub newStub(io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceStub>() {
        @java.lang.Override
        public NoteSummaryServiceStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new NoteSummaryServiceStub(channel, callOptions);
        }
      };
    return NoteSummaryServiceStub.newStub(factory, channel);
  }

  /**
   * Creates a new blocking-style stub that supports unary and streaming output calls on the service
   */
  public static NoteSummaryServiceBlockingStub newBlockingStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceBlockingStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceBlockingStub>() {
        @java.lang.Override
        public NoteSummaryServiceBlockingStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new NoteSummaryServiceBlockingStub(channel, callOptions);
        }
      };
    return NoteSummaryServiceBlockingStub.newStub(factory, channel);
  }

  /**
   * Creates a new ListenableFuture-style stub that supports unary calls on the service
   */
  public static NoteSummaryServiceFutureStub newFutureStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceFutureStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<NoteSummaryServiceFutureStub>() {
        @java.lang.Override
        public NoteSummaryServiceFutureStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new NoteSummaryServiceFutureStub(channel, callOptions);
        }
      };
    return NoteSummaryServiceFutureStub.newStub(factory, channel);
  }

  /**
   */
  public interface AsyncService {

    /**
     * <pre>
     * RPC method to get a summary of a note
     * </pre>
     */
    default void getNoteSummary(com.notes.app.grpc.NoteSummaryRequest request,
        io.grpc.stub.StreamObserver<com.notes.app.grpc.NoteSummaryResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetNoteSummaryMethod(), responseObserver);
    }
  }

  /**
   * Base class for the server implementation of the service NoteSummaryService.
   */
  public static abstract class NoteSummaryServiceImplBase
      implements io.grpc.BindableService, AsyncService {

    @java.lang.Override public final io.grpc.ServerServiceDefinition bindService() {
      return NoteSummaryServiceGrpc.bindService(this);
    }
  }

  /**
   * A stub to allow clients to do asynchronous rpc calls to service NoteSummaryService.
   */
  public static final class NoteSummaryServiceStub
      extends io.grpc.stub.AbstractAsyncStub<NoteSummaryServiceStub> {
    private NoteSummaryServiceStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected NoteSummaryServiceStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new NoteSummaryServiceStub(channel, callOptions);
    }

    /**
     * <pre>
     * RPC method to get a summary of a note
     * </pre>
     */
    public void getNoteSummary(com.notes.app.grpc.NoteSummaryRequest request,
        io.grpc.stub.StreamObserver<com.notes.app.grpc.NoteSummaryResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetNoteSummaryMethod(), getCallOptions()), request, responseObserver);
    }
  }

  /**
   * A stub to allow clients to do synchronous rpc calls to service NoteSummaryService.
   */
  public static final class NoteSummaryServiceBlockingStub
      extends io.grpc.stub.AbstractBlockingStub<NoteSummaryServiceBlockingStub> {
    private NoteSummaryServiceBlockingStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected NoteSummaryServiceBlockingStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new NoteSummaryServiceBlockingStub(channel, callOptions);
    }

    /**
     * <pre>
     * RPC method to get a summary of a note
     * </pre>
     */
    public com.notes.app.grpc.NoteSummaryResponse getNoteSummary(com.notes.app.grpc.NoteSummaryRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetNoteSummaryMethod(), getCallOptions(), request);
    }
  }

  /**
   * A stub to allow clients to do ListenableFuture-style rpc calls to service NoteSummaryService.
   */
  public static final class NoteSummaryServiceFutureStub
      extends io.grpc.stub.AbstractFutureStub<NoteSummaryServiceFutureStub> {
    private NoteSummaryServiceFutureStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected NoteSummaryServiceFutureStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new NoteSummaryServiceFutureStub(channel, callOptions);
    }

    /**
     * <pre>
     * RPC method to get a summary of a note
     * </pre>
     */
    public com.google.common.util.concurrent.ListenableFuture<com.notes.app.grpc.NoteSummaryResponse> getNoteSummary(
        com.notes.app.grpc.NoteSummaryRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetNoteSummaryMethod(), getCallOptions()), request);
    }
  }

  private static final int METHODID_GET_NOTE_SUMMARY = 0;

  private static final class MethodHandlers<Req, Resp> implements
      io.grpc.stub.ServerCalls.UnaryMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.ServerStreamingMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.ClientStreamingMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.BidiStreamingMethod<Req, Resp> {
    private final AsyncService serviceImpl;
    private final int methodId;

    MethodHandlers(AsyncService serviceImpl, int methodId) {
      this.serviceImpl = serviceImpl;
      this.methodId = methodId;
    }

    @java.lang.Override
    @java.lang.SuppressWarnings("unchecked")
    public void invoke(Req request, io.grpc.stub.StreamObserver<Resp> responseObserver) {
      switch (methodId) {
        case METHODID_GET_NOTE_SUMMARY:
          serviceImpl.getNoteSummary((com.notes.app.grpc.NoteSummaryRequest) request,
              (io.grpc.stub.StreamObserver<com.notes.app.grpc.NoteSummaryResponse>) responseObserver);
          break;
        default:
          throw new AssertionError();
      }
    }

    @java.lang.Override
    @java.lang.SuppressWarnings("unchecked")
    public io.grpc.stub.StreamObserver<Req> invoke(
        io.grpc.stub.StreamObserver<Resp> responseObserver) {
      switch (methodId) {
        default:
          throw new AssertionError();
      }
    }
  }

  public static final io.grpc.ServerServiceDefinition bindService(AsyncService service) {
    return io.grpc.ServerServiceDefinition.builder(getServiceDescriptor())
        .addMethod(
          getGetNoteSummaryMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.notes.app.grpc.NoteSummaryRequest,
              com.notes.app.grpc.NoteSummaryResponse>(
                service, METHODID_GET_NOTE_SUMMARY)))
        .build();
  }

  private static abstract class NoteSummaryServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoFileDescriptorSupplier, io.grpc.protobuf.ProtoServiceDescriptorSupplier {
    NoteSummaryServiceBaseDescriptorSupplier() {}

    @java.lang.Override
    public com.google.protobuf.Descriptors.FileDescriptor getFileDescriptor() {
      return com.notes.app.grpc.NoteSummaryProto.getDescriptor();
    }

    @java.lang.Override
    public com.google.protobuf.Descriptors.ServiceDescriptor getServiceDescriptor() {
      return getFileDescriptor().findServiceByName("NoteSummaryService");
    }
  }

  private static final class NoteSummaryServiceFileDescriptorSupplier
      extends NoteSummaryServiceBaseDescriptorSupplier {
    NoteSummaryServiceFileDescriptorSupplier() {}
  }

  private static final class NoteSummaryServiceMethodDescriptorSupplier
      extends NoteSummaryServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoMethodDescriptorSupplier {
    private final java.lang.String methodName;

    NoteSummaryServiceMethodDescriptorSupplier(java.lang.String methodName) {
      this.methodName = methodName;
    }

    @java.lang.Override
    public com.google.protobuf.Descriptors.MethodDescriptor getMethodDescriptor() {
      return getServiceDescriptor().findMethodByName(methodName);
    }
  }

  private static volatile io.grpc.ServiceDescriptor serviceDescriptor;

  public static io.grpc.ServiceDescriptor getServiceDescriptor() {
    io.grpc.ServiceDescriptor result = serviceDescriptor;
    if (result == null) {
      synchronized (NoteSummaryServiceGrpc.class) {
        result = serviceDescriptor;
        if (result == null) {
          serviceDescriptor = result = io.grpc.ServiceDescriptor.newBuilder(SERVICE_NAME)
              .setSchemaDescriptor(new NoteSummaryServiceFileDescriptorSupplier())
              .addMethod(getGetNoteSummaryMethod())
              .build();
        }
      }
    }
    return result;
  }
}
