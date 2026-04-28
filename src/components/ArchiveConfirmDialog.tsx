import React, { useState, useEffect } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Badge } from "@radix-ui/themes";
import {
	AlertTriangle,
	Clock,
	CheckCircle2,
	XCircle,
	Calendar,
	Edit3
} from "lucide-react";
import { MarkdownDisplay } from "@/components/MarkdownDisplay";
import { Task, TodoItem } from "@/contexts/TimeTrackingContext";

interface ArchiveConfirmDialogProps {
	isOpen: boolean;
	onClose: () => void;
	onConfirm: (notes?: string) => void;
	currentTask: Task | null;
	tasks: Task[];
	todoItems: TodoItem[];
	dayStartTime: Date | null;
}

export const ArchiveConfirmDialog: React.FC<ArchiveConfirmDialogProps> = ({
	isOpen,
	onClose,
	onConfirm,
	currentTask,
	tasks,
	todoItems,
	dayStartTime,
}) => {
	const [notes, setNotes] = useState("");
	const [showingFrom, setShowingFrom] = useState<"endDay" | "archive">("archive");

	useEffect(() => {
		if (isOpen) {
			setNotes("");
		}
	}, [isOpen]);

	const hasActiveTask = currentTask !== null;
	const incompleteTodos = todoItems.filter((item) => !item.completed);
	const hasIncompleteTodos = incompleteTodos.length > 0;

	const needsWarning = hasActiveTask || hasIncompleteTodos;

	const handleConfirm = () => {
		onConfirm(notes.trim() || undefined);
		onClose();
	};

	const formatTime = (date: Date): string => {
		return date.toLocaleTimeString("zh-CN", {
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	return (
		<Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-[90dvw] max-h-[90dvh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2">
						<Calendar className="w-5 h-5 text-blue-600" />
						<span>确认归档今天</span>
					</DialogTitle>
					<DialogDescription>
						{dayStartTime && (
							<span className="text-sm text-muted-foreground">
								{dayStartTime.toLocaleDateString("zh-CN", {
									year: "numeric",
									month: "long",
									day: "numeric",
									weekday: "long",
								})}
							</span>
						)}
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-4">
					{/* Warning section */}
					{needsWarning && (
						<div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
							<div className="flex items-start gap-3">
								<AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
								<div className="flex-1 space-y-3">
									<h4 className="font-medium text-amber-800">
										还有未完成的项目
									</h4>

									{/* Active task warning */}
									{hasActiveTask && (
										<div className="flex items-center gap-2 text-sm text-amber-700">
											<Clock className="w-4 h-4" />
											<span>
												任务 "<strong>{currentTask?.title}</strong>" 正在计时中
											</span>
											<Badge variant="solid" color="amber">
												Active
											</Badge>
										</div>
									)}

									{/* Incomplete todos warning */}
									{hasIncompleteTodos && (
										<div className="space-y-1">
											<div className="flex items-center gap-2 text-sm text-amber-700">
												<XCircle className="w-4 h-4" />
												<span>
													有 <strong>{incompleteTodos.length}</strong> 个待办事项未完成
												</span>
											</div>
											<ul className="text-xs text-amber-600 space-y-1 ml-6 list-disc">
												{incompleteTodos.slice(0, 3).map((item) => (
													<li key={item.id}>{item.text}</li>
												))}
												{incompleteTodos.length > 3 && (
													<li>... 还有 {incompleteTodos.length - 3} 个</li>
												)}
											</ul>
										</div>
									)}

									<p className="text-xs text-amber-600 mt-2">
										{hasActiveTask &&
											"正在计时的任务将被自动停止并记录时长。"}
										{hasActiveTask && hasIncompleteTodos && " "}
										{hasIncompleteTodos &&
											"未完成的待办事项将被保留到明天。"}
									</p>
								</div>
							</div>
						</div>
					)}

					{/* Summary section */}
					<div className="space-y-2">
						<Label className="text-sm font-medium">今日摘要</Label>
						<div className="grid grid-cols-2 gap-3 text-sm">
							<div className="flex items-center gap-2">
								<CheckCircle2 className="w-4 h-4 text-green-600" />
								<span className="text-muted-foreground">任务数量:</span>
								<span className="font-medium">{tasks.length}</span>
							</div>
							{hasActiveTask && (
								<div className="flex items-center gap-2">
									<Clock className="w-4 h-4 text-amber-600" />
									<span className="text-muted-foreground">进行中:</span>
									<span className="font-medium text-amber-600">1</span>
								</div>
							)}
							<div className="flex items-center gap-2">
								<CheckCircle2 className="w-4 h-4 text-green-600" />
								<span className="text-muted-foreground">已完成待办:</span>
								<span className="font-medium">
									{todoItems.filter((item) => item.completed).length}
								</span>
							</div>
							<div className="flex items-center gap-2">
								<XCircle className="w-4 h-4 text-amber-600" />
								<span className="text-muted-foreground">未完成待办:</span>
								<span className="font-medium text-amber-600">
									{incompleteTodos.length}
								</span>
							</div>
						</div>
					</div>

					{/* Notes section */}
					<div className="space-y-2">
						<Label className="text-sm font-medium flex items-center gap-2">
							<Edit3 className="w-4 h-4" />
							归档备注 (可选)
						</Label>
						<Tabs defaultValue="edit" className="w-full">
							<TabsList className="grid w-full grid-cols-2">
								<TabsTrigger value="edit">编辑</TabsTrigger>
								<TabsTrigger value="preview">预览</TabsTrigger>
							</TabsList>
							<TabsContent value="edit">
								<Textarea
									value={notes}
									onChange={(e) => setNotes(e.target.value)}
									placeholder="添加关于今天的备注 (支持 Markdown)..."
									className="min-h-[100px] resize-none"
								/>
							</TabsContent>
							<TabsContent value="preview">
								<div className="w-full min-h-[100px] p-3 border rounded-md bg-background">
									{notes ? (
										<MarkdownDisplay content={notes} />
									) : (
										<p className="text-sm text-muted-foreground">
											暂无备注可预览
										</p>
									)}
								</div>
							</TabsContent>
						</Tabs>
					</div>
				</div>

				<DialogFooter className="flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
					<Button variant="outline" onClick={onClose}>
						取消
					</Button>
					<Button
						onClick={handleConfirm}
						className={
							needsWarning
								? "bg-amber-600 hover:bg-amber-700"
								: "bg-green-600 hover:bg-green-700"
						}
					>
						{needsWarning ? "仍要归档" : "确认归档"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
