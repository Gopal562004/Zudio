import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  ArrowRight,
  Truck,
  RotateCcw,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { getUserOrders, requestOrderReturn } from "../../mongo/orderServices";

const statusStyle = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Processing: "bg-blue-50 text-blue-800 border-blue-200",
  Shipped: "bg-indigo-50 text-indigo-800 border-indigo-200",
  Delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

const TRACKING_STEPS = ["Order Placed", "Processing", "Shipped", "Delivered"];

const RETURN_REASONS = [
  "Size / fit issue",
  "Defective or damaged item",
  "Received wrong product",
  "Quality not as expected",
];

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [returnModalOrder, setReturnModalOrder] = useState(null);
  const [returnReason, setReturnReason] = useState(RETURN_REASONS[0]);
  const [submittingReturn, setSubmittingReturn] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getUserOrders();
      const list = Array.isArray(data) ? data : data?.orders || [];
      setOrders(list);
    } catch (error) {
      if (error?.response?.status !== 404) {
        toast.error("Could not load your orders.");
      }
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    if (!returnModalOrder) return;
    setSubmittingReturn(true);
    try {
      await requestOrderReturn(returnModalOrder._id, returnReason);
      toast.success("Return & refund request submitted!");
      setReturnModalOrder(null);
      await fetchOrders();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Could not submit return request."
      );
    } finally {
      setSubmittingReturn(false);
    }
  };

  const getStepIndex = (status) => {
    if (status === "Delivered") return 3;
    if (status === "Shipped") return 2;
    if (status === "Processing") return 1;
    return 0;
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-neutral-200 pb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            Tracking, Returns & Refunds
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1">
            My Orders
          </h1>
        </div>
        <span className="text-xs text-neutral-500 font-mono">
          {orders.length} {orders.length === 1 ? "Order" : "Orders"}
        </span>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="h-36 bg-neutral-100 animate-pulse border border-neutral-200"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="border border-neutral-200 p-10 text-center bg-neutral-50">
          <div className="w-12 h-12 mx-auto mb-4 bg-white border border-neutral-200 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-neutral-400" />
          </div>
          <h2 className="text-base font-semibold text-neutral-900">
            No orders placed yet
          </h2>
          <p className="text-xs text-neutral-500 mt-1 mb-5">
            When you place an order, you can track its live status and manage returns here.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const status = order.orderStatus || order.status || "Processing";
            const badge =
              statusStyle[status] ||
              "bg-neutral-100 text-neutral-800 border-neutral-200";
            const activeStep = getStepIndex(status);
            const isExpanded = expandedOrder === order._id;
            const hasReturn = order.returnStatus && order.returnStatus !== "None";

            return (
              <div
                key={order._id}
                className="border border-neutral-200 bg-white p-5 space-y-4"
              >
                {/* Top Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Package className="w-4 h-4 text-neutral-500" />
                    <span className="text-xs font-mono font-semibold text-neutral-900">
                      #{order._id?.slice(-8).toUpperCase()}
                    </span>
                    {order.trackingNumber && (
                      <span className="text-[11px] font-mono bg-neutral-100 px-2 py-0.5 text-neutral-700 border border-neutral-200">
                        TRK: {order.trackingNumber}
                      </span>
                    )}
                    <span className="text-xs text-neutral-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : ""}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {hasReturn && (
                      <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 border bg-amber-50 text-amber-800 border-amber-200">
                        Return: {order.returnStatus}
                      </span>
                    )}
                    <span
                      className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 border ${badge}`}
                    >
                      {status}
                    </span>
                  </div>
                </div>

                {/* Live Tracking Progress Stepper */}
                <div className="py-2">
                  <div className="grid grid-cols-4 gap-2">
                    {TRACKING_STEPS.map((step, idx) => {
                      const done = idx <= activeStep;
                      return (
                        <div key={step} className="space-y-1.5">
                          <div
                            className={`h-1 w-full ${
                              done ? "bg-black" : "bg-neutral-200"
                            }`}
                          />
                          <div className="flex items-center gap-1">
                            {done ? (
                              <CheckCircle2 className="w-3 h-3 text-black flex-shrink-0" />
                            ) : (
                              <Clock className="w-3 h-3 text-neutral-300 flex-shrink-0" />
                            )}
                            <span
                              className={`text-[10px] uppercase tracking-wider truncate ${
                                done
                                  ? "text-black font-semibold"
                                  : "text-neutral-400"
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items */}
                <div className="divide-y divide-neutral-100">
                  {(order.items || order.orderItems || []).map((item, idx) => {
                    const prod = item.product || {};
                    return (
                      <div
                        key={item._id || idx}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {prod.images?.[0] && (
                            <img
                              src={prod.images[0]}
                              alt={prod.name || "Product"}
                              className="w-12 h-14 object-cover object-top bg-neutral-100 border border-neutral-200 flex-shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-neutral-900 truncate">
                              {prod.name || item.name || "Zudio Item"}
                            </p>
                            <p className="text-xs text-neutral-500">
                              Size: {item.size || "M"} • Qty: {item.quantity || 1}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold">
                          ₹
                          {Number(
                            (item.price || prod.price || 0) *
                              (item.quantity || 1)
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Return / Refund Status Banner */}
                {hasReturn && (
                  <div className="p-3 bg-neutral-50 border border-neutral-200 text-xs flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-neutral-900">
                        Refund Status: {order.refundStatus || "Processing"}
                      </span>
                      {order.returnReason && (
                        <span className="text-neutral-500 ml-2">
                          ({order.returnReason})
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-semibold">
                      ₹
                      {Number(
                        order.refundAmount || order.totalAmount || 0
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                )}

                {/* Expandable Tracking History */}
                {isExpanded && (
                  <div className="p-4 bg-neutral-50 border border-neutral-200 space-y-3">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-neutral-700 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      Tracking History
                    </p>
                    <div className="space-y-2.5 border-l-2 border-black pl-3">
                      {(order.trackingHistory?.length
                        ? order.trackingHistory
                        : [
                            {
                              status,
                              location: "Zudio Central Hub",
                              note: "Order registered in system",
                              timestamp: order.createdAt,
                            },
                          ]
                      ).map((ev, i) => (
                        <div key={i} className="text-xs">
                          <p className="font-semibold text-neutral-900">
                            {ev.status} —{" "}
                            <span className="font-normal text-neutral-500">
                              {ev.location}
                            </span>
                          </p>
                          {ev.note && (
                            <p className="text-neutral-600">{ev.note}</p>
                          )}
                          {ev.timestamp && (
                            <p className="text-[10px] text-neutral-400">
                              {new Date(ev.timestamp).toLocaleString("en-IN")}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-200">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 mr-2">
                      Total ({order.paymentMethod || "COD"})
                    </span>
                    <span className="text-base font-bold">
                      ₹
                      {Number(
                        order.totalAmount || order.totalPrice || 0
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOrder(isExpanded ? null : order._id)
                      }
                      className="px-3 py-1.5 text-xs uppercase tracking-wider font-semibold border border-neutral-300 hover:border-black transition cursor-pointer"
                    >
                      {isExpanded ? "Hide History" : "Track History"}
                    </button>

                    {!hasReturn && status !== "Cancelled" && (
                      <button
                        type="button"
                        onClick={() => setReturnModalOrder(order)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs uppercase tracking-wider font-semibold border border-black hover:bg-black hover:text-white transition cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Return / Refund
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Return & Refund Modal */}
      {returnModalOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setReturnModalOrder(null)}
        >
          <form
            onSubmit={handleReturnSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-black p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">
                Request Return & Refund
              </h3>
              <button
                type="button"
                onClick={() => setReturnModalOrder(null)}
                className="p-1 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-neutral-600">
              Order #{returnModalOrder._id?.slice(-8).toUpperCase()} • Refund
              amount:{" "}
              <strong>
                ₹
                {Number(returnModalOrder.totalAmount || 0).toLocaleString(
                  "en-IN"
                )}
              </strong>
            </p>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                Reason for Return
              </label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
              >
                {RETURN_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={submittingReturn}
              className="w-full bg-black text-white py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition cursor-pointer disabled:opacity-50"
            >
              {submittingReturn ? "Submitting..." : "Submit Return Request"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
